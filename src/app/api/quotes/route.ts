import { NextResponse } from "next/server";
import { getProductById } from "@/lib/data/products";
import { getSessionUser } from "@/lib/auth/session";
import { audit, getDb, newId, nextQuoteNumber } from "@/lib/server/store";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { isValidPhone } from "@/lib/utils";
import type { PackKey, Quotation } from "@/lib/types";

interface QuoteRequest {
  businessName: string;
  contactName: string;
  phone: string;
  email?: string;
  stateCode: string;
  district: string;
  message?: string;
  lines: { productId: string; packKey: PackKey; quantity: number }[];
}

/** Quotation / enquiry-basket submission. */
export async function POST(req: Request) {
  const { allowed } = rateLimit(clientKey(req, "quotes"), { limit: 6, windowMs: 60_000 });
  if (!allowed) {
    return NextResponse.json({ error: "Too many attempts. Please wait a minute." }, { status: 429 });
  }

  let body: QuoteRequest;
  try {
    body = (await req.json()) as QuoteRequest;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body.contactName?.trim() || !isValidPhone(body.phone ?? "")) {
    return NextResponse.json({ error: "Valid contact name and mobile number are required." }, { status: 400 });
  }
  if (!Array.isArray(body.lines) || body.lines.length === 0 || body.lines.length > 100) {
    return NextResponse.json({ error: "Add at least one product to the quotation." }, { status: 400 });
  }

  const items: Quotation["items"] = [];
  for (const line of body.lines) {
    const product = getProductById(line.productId);
    if (!product) continue;
    const qty = Math.min(Math.max(1, Math.floor(line.quantity)), 100000);
    items.push({
      productId: product.id,
      sku: product.sku,
      name: product.name,
      quantity: qty,
      packKey: line.packKey,
    });
  }
  if (items.length === 0) {
    return NextResponse.json({ error: "No valid products in the request." }, { status: 400 });
  }

  const user = await getSessionUser();
  const now = new Date().toISOString();
  const quote: Quotation = {
    id: newId("q"),
    quoteNumber: nextQuoteNumber(),
    userId: user?.id ?? null,
    businessName: body.businessName?.trim() || body.contactName.trim(),
    contactName: body.contactName.trim(),
    phone: body.phone.trim(),
    email: body.email?.trim(),
    stateCode: body.stateCode || "UK",
    district: body.district?.trim() || "",
    items,
    status: "pending",
    message: body.message?.slice(0, 800),
    createdAt: now,
    updatedAt: now,
  };
  getDb().quotations.set(quote.id, quote);
  audit(user?.email ?? "guest", "quote.create", quote.quoteNumber, `${items.length} line(s)`);

  return NextResponse.json({ ok: true, quoteNumber: quote.quoteNumber });
}
