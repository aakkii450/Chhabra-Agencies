import { NextResponse } from "next/server";
import { findOrderByNumber } from "@/lib/server/store";
import { clientKey, rateLimit } from "@/lib/rate-limit";

/**
 * Public order tracking: requires BOTH order number and the phone number the
 * order was placed with, so strangers can't enumerate orders.
 */
export async function GET(req: Request) {
  const { allowed } = rateLimit(clientKey(req, "track"), { limit: 15, windowMs: 60_000 });
  if (!allowed) {
    return NextResponse.json({ error: "Too many attempts. Please wait a minute." }, { status: 429 });
  }

  const url = new URL(req.url);
  const orderNumber = url.searchParams.get("order")?.trim();
  const phone = url.searchParams.get("phone")?.replace(/\D/g, "").slice(-10);

  if (!orderNumber || !phone || phone.length !== 10) {
    return NextResponse.json({ error: "Order number and registered mobile number are required." }, { status: 400 });
  }

  const order = findOrderByNumber(orderNumber);
  const orderPhone = order?.customerPhone.replace(/\D/g, "").slice(-10);
  if (!order || orderPhone !== phone) {
    return NextResponse.json(
      { error: "No order found for that number/phone combination." },
      { status: 404 },
    );
  }

  return NextResponse.json({
    ok: true,
    order: {
      orderNumber: order.orderNumber,
      status: order.status,
      orderType: order.orderType,
      placedAt: order.placedAt,
      updatedAt: order.updatedAt,
      pickupSlot: order.pickupSlot,
      grandTotal: order.grandTotal,
      paymentStatus: order.paymentStatus,
      timeline: order.timeline,
      items: order.items.map((i) => ({ name: i.name, quantity: i.quantity, packLabel: i.packLabel })),
    },
  });
}
