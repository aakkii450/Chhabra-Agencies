import { NextResponse } from "next/server";
import { getProductById } from "@/lib/data/products";
import {
  canOrderOnCredit,
  computeGst,
  meetsMinimumOrder,
  round2,
  verifyLine,
} from "@/lib/pricing";
import { summarise } from "@/lib/serviceability";
import { validateCoupon } from "@/lib/payments";
import { getSessionUser } from "@/lib/auth/session";
import { audit, getDb, newId, nextOrderNumber } from "@/lib/server/store";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { isValidPhone, isValidPin, isValidGstin } from "@/lib/utils";
import type { CustomerType, Order, PackKey, PaymentMethod } from "@/lib/types";

interface OrderRequest {
  lines: { productId: string; packKey: PackKey; quantity: number }[];
  customer: { name: string; phone: string; email?: string };
  customerType: CustomerType;
  fulfilment: "pickup" | "delivery";
  pickupSlot?: string;
  address?: {
    line1: string; line2?: string; district: string; stateCode: string;
    stateName: string; pin: string; gstin?: string;
  };
  transportPreference?: string;
  freightResponsibility?: "customer" | "to-pay" | "tbd";
  couponCode?: string;
  notes?: string;
  paymentMethod: PaymentMethod;
  location: { stateCode: string; district: string; pin: string };
  acknowledgements: { age: boolean; safety: boolean; terms: boolean };
}

/**
 * Order creation — every price is recomputed server-side; the client sends
 * only product references. Serviceability, minimum order, stock, coupon and
 * credit rules are all enforced here.
 */
export async function POST(req: Request) {
  const { allowed } = rateLimit(clientKey(req, "orders"), { limit: 8, windowMs: 60_000 });
  if (!allowed) {
    return NextResponse.json({ error: "Too many attempts. Please wait a minute." }, { status: 429 });
  }

  let body: OrderRequest;
  try {
    body = (await req.json()) as OrderRequest;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  /* ------------------------- Basic validation ---------------------- */
  if (!body.acknowledgements?.age || !body.acknowledgements?.safety || !body.acknowledgements?.terms) {
    return NextResponse.json(
      { error: "Age, safety and terms acknowledgements are required for fireworks orders." },
      { status: 400 },
    );
  }
  if (!body.customer?.name?.trim() || !isValidPhone(body.customer?.phone ?? "")) {
    return NextResponse.json({ error: "Valid name and Indian mobile number are required." }, { status: 400 });
  }
  if (!Array.isArray(body.lines) || body.lines.length === 0 || body.lines.length > 100) {
    return NextResponse.json({ error: "Cart is empty or invalid." }, { status: 400 });
  }
  if (body.fulfilment === "delivery") {
    const a = body.address;
    if (!a?.line1?.trim() || !a.district?.trim() || !isValidPin(a.pin ?? "")) {
      return NextResponse.json({ error: "A complete delivery address with valid PIN is required." }, { status: 400 });
    }
    if (a.gstin && !isValidGstin(a.gstin)) {
      return NextResponse.json({ error: "GSTIN format is invalid." }, { status: 400 });
    }
  }

  /* ----------------------- Serviceability gate --------------------- */
  const stateCode = body.fulfilment === "delivery"
    ? body.address!.stateCode
    : body.location?.stateCode ?? "UK";
  const service = summarise({
    stateCode,
    stateName: stateCode,
    district: body.location?.district ?? "",
    pin: body.location?.pin ?? "",
    fulfilment: body.fulfilment,
    customerType: body.customerType,
  });
  if (!service.checkoutEnabled) {
    return NextResponse.json(
      { error: "Online checkout is not enabled for this location/buyer type. Please use the quotation flow." },
      { status: 403 },
    );
  }

  /* -------------------- Server-side price verification ------------- */
  const user = await getSessionUser();
  const profile = user ? getDb().wholesaleProfiles.get(user.id) : undefined;
  const priceCtx = { wholesaleProfile: profile ?? null };

  const items = [];
  for (const line of body.lines) {
    const product = getProductById(line.productId);
    if (!product) {
      return NextResponse.json({ error: `Unknown product in cart (${line.productId}).` }, { status: 400 });
    }
    if (product.wholesaleOnly && profile?.status !== "approved") {
      return NextResponse.json(
        { error: `${product.name} is wholesale-only. Please apply for a wholesale account.` },
        { status: 403 },
      );
    }
    let verified;
    try {
      verified = verifyLine(product, line.packKey, line.quantity, priceCtx);
    } catch (e) {
      return NextResponse.json({ error: (e as Error).message }, { status: 400 });
    }
    const unitsNeeded = verified.unitsPerPack * verified.quantity;
    if (unitsNeeded > product.stock) {
      return NextResponse.json(
        { error: `${product.name}: only ${product.stock} unit(s) in stock.` },
        { status: 409 },
      );
    }
    items.push(verified);
  }

  const subtotal = round2(items.reduce((s, i) => s + i.lineTotal, 0));

  /* ------------------------- Minimum order ------------------------- */
  const minCheck = meetsMinimumOrder(subtotal, service.minOrder);
  if (!minCheck.ok) {
    return NextResponse.json(
      { error: `Minimum order for your location/buyer type is ₹${service.minOrder.toLocaleString("en-IN")} — you're ₹${minCheck.shortfall.toLocaleString("en-IN")} short.` },
      { status: 400 },
    );
  }

  /* ---------------------------- Coupon ----------------------------- */
  let discount = 0;
  if (body.couponCode) {
    const coupon = validateCoupon(body.couponCode, subtotal);
    if (!coupon.valid) {
      return NextResponse.json({ error: coupon.reason ?? "Invalid coupon." }, { status: 400 });
    }
    discount = coupon.discount;
  }

  /* -------------------------- Credit gate -------------------------- */
  const gst = computeGst(items, stateCode);
  const grandTotal = round2(subtotal - discount + gst.total);

  if (body.paymentMethod === "approved-credit") {
    const credit = canOrderOnCredit(profile, grandTotal);
    if (!credit.allowed) {
      return NextResponse.json({ error: credit.reason }, { status: 403 });
    }
    if (profile) profile.creditUsed = round2(profile.creditUsed + grandTotal);
  }

  /* --------------------------- Persist ----------------------------- */
  const db = getDb();
  const now = new Date().toISOString();
  const order: Order = {
    id: newId("o"),
    orderNumber: nextOrderNumber(),
    userId: user?.id ?? null,
    customerName: body.customer.name.trim(),
    customerPhone: body.customer.phone.trim(),
    customerEmail: body.customer.email?.trim(),
    customerType: body.customerType,
    orderType: body.fulfilment === "pickup" ? "pickup" : "transport",
    status: body.paymentMethod === "cash-at-pickup" || body.paymentMethod === "approved-credit" ? "new" : "payment-pending",
    items,
    subtotal,
    gst,
    freightNote: service.freightNote,
    freightResponsibility:
      body.fulfilment === "pickup" ? "included" : (body.freightResponsibility ?? "to-pay"),
    transportPreference: body.transportPreference,
    couponCode: body.couponCode?.toUpperCase(),
    discount,
    grandTotal,
    paymentMethod: body.paymentMethod,
    paymentStatus: "pending",
    address: body.address
      ? { id: newId("addr"), label: "Delivery", name: body.customer.name, phone: body.customer.phone, ...body.address }
      : undefined,
    pickupSlot: body.pickupSlot,
    notes: body.notes?.slice(0, 500),
    placedAt: now,
    updatedAt: now,
    timeline: [{ status: "new", at: now }],
  };
  db.orders.set(order.id, order);
  audit(user?.email ?? "guest", "order.create", order.orderNumber, `₹${grandTotal} • ${order.orderType} • ${order.paymentMethod}`);

  return NextResponse.json({
    ok: true,
    orderNumber: order.orderNumber,
    grandTotal,
    gst,
    subtotal,
    discount,
    paymentMethod: order.paymentMethod,
  });
}
