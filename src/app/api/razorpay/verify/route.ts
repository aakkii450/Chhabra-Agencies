import { NextResponse } from "next/server";
import { verifyPaymentSignature } from "@/lib/razorpay";
import { audit, findOrderByNumber, updateOrderStatus } from "@/lib/server/store";

/**
 * Payment callback verification. The signature is checked with the secret key
 * before any order state changes — client-side "success" is never trusted.
 */
export async function POST(req: Request) {
  let body: {
    orderNumber?: string;
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const order = body.orderNumber ? findOrderByNumber(body.orderNumber) : undefined;
  if (!order) return NextResponse.json({ error: "Order not found." }, { status: 404 });

  const valid =
    body.razorpay_order_id && body.razorpay_payment_id && body.razorpay_signature
      ? verifyPaymentSignature({
          orderId: body.razorpay_order_id,
          paymentId: body.razorpay_payment_id,
          signature: body.razorpay_signature,
        })
      : false;

  if (!valid) {
    audit("razorpay", "payment.verify-failed", order.orderNumber, "Signature mismatch or missing keys");
    return NextResponse.json({ error: "Payment signature verification failed." }, { status: 400 });
  }

  order.paymentStatus = "paid";
  updateOrderStatus(order.id, "payment-received", "razorpay", `Payment ${body.razorpay_payment_id}`);
  return NextResponse.json({ ok: true });
}
