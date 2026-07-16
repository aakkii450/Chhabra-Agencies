import { NextResponse } from "next/server";
import { createPaymentOrder, razorpayConfigured } from "@/lib/razorpay";
import { findOrderByNumber } from "@/lib/server/store";
import { clientKey, rateLimit } from "@/lib/rate-limit";

/**
 * Creates a Razorpay payment order for an existing platform order.
 * The amount comes from the server-side order record — never from the client.
 */
export async function POST(req: Request) {
  const { allowed } = rateLimit(clientKey(req, "rzp-order"), { limit: 10, windowMs: 60_000 });
  if (!allowed) {
    return NextResponse.json({ error: "Too many attempts." }, { status: 429 });
  }

  let body: { orderNumber?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const order = body.orderNumber ? findOrderByNumber(body.orderNumber) : undefined;
  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }
  if (order.paymentStatus === "paid") {
    return NextResponse.json({ error: "Order is already paid." }, { status: 409 });
  }

  const rzpOrder = await createPaymentOrder(order.grandTotal, order.orderNumber);
  return NextResponse.json({
    ok: true,
    configured: razorpayConfigured(),
    rzpOrder,
  });
}
