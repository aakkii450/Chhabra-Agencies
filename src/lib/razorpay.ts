/**
 * Razorpay-ready payment module (PLACEHOLDER integration).
 *
 * Configure via environment variables:
 *   RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET
 *
 * When keys are absent the module runs in "offline" mode: orders are created
 * with payment status "pending" and customers are guided to UPI/bank
 * transfer/pickup payment. No card data ever touches this server.
 */

import { createHmac, timingSafeEqual } from "crypto";

export function razorpayConfigured(): boolean {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

export interface RazorpayOrderStub {
  id: string;
  amount: number; // paise
  currency: "INR";
  status: "created" | "offline";
  keyId?: string;
}

/**
 * Create a payment order. With real keys this would call
 * `POST https://api.razorpay.com/v1/orders`; in offline mode it returns a
 * stub so the rest of the checkout flow can be exercised end-to-end.
 */
export async function createPaymentOrder(
  amountInr: number,
  receipt: string,
): Promise<RazorpayOrderStub> {
  const amount = Math.round(amountInr * 100);
  if (!razorpayConfigured()) {
    return { id: `offline_${receipt}`, amount, currency: "INR", status: "offline" };
  }
  const auth = Buffer.from(
    `${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`,
  ).toString("base64");
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ amount, currency: "INR", receipt }),
  });
  if (!res.ok) throw new Error(`Razorpay order creation failed (${res.status})`);
  const data = (await res.json()) as { id: string };
  return {
    id: data.id,
    amount,
    currency: "INR",
    status: "created",
    keyId: process.env.RAZORPAY_KEY_ID,
  };
}

/**
 * Verify the payment signature returned by Razorpay checkout.
 * `signature = HMAC_SHA256(order_id + "|" + payment_id, key_secret)`.
 */
export function verifyPaymentSignature(opts: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return false;
  const expected = createHmac("sha256", secret)
    .update(`${opts.orderId}|${opts.paymentId}`)
    .digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(opts.signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Verify a Razorpay webhook payload signature. */
export function verifyWebhookSignature(rawBody: string, signature: string): boolean {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
