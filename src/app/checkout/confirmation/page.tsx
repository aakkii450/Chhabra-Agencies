import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { findOrderByNumber } from "@/lib/server/store";
import { orderStatus, paymentConfirmation } from "@/lib/whatsapp";
import { formatINR } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";
import type { SearchParams } from "@/lib/catalog-params";

export const metadata: Metadata = pageMetadata({
  title: "Order Confirmation",
  description: "Your Chhabra Agencies order confirmation.",
  path: "/checkout/confirmation",
  noIndex: true,
});

const PAYMENT_INSTRUCTIONS: Record<string, string> = {
  upi: "Pay via UPI to the ID we send on WhatsApp/SMS. Your order is processed after payment confirmation.",
  razorpay: "Complete the secure Razorpay payment using the link we send. (Demo mode: keys not configured.)",
  "bank-transfer": "Transfer to the bank account shared on WhatsApp/email, then send the UTR number for quick confirmation.",
  "payment-link": "A secure payment link is on its way to your WhatsApp/email.",
  "cash-at-pickup": "Pay in cash (or UPI) at our Gadarpur counter when you collect the order.",
  "approved-credit": "Order booked against your approved credit line as per agreed terms.",
};

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const orderNumber = (Array.isArray(sp.order) ? sp.order[0] : sp.order) ?? "";
  const order = orderNumber ? findOrderByNumber(orderNumber) : undefined;

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-extrabold">Order not found</h1>
        <p className="mt-3 text-sm text-muted">
          We couldn&apos;t locate this order in the current session. The demo store resets on
          server restart — use Track Order with your order number and phone, or contact us.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button href="/track-order">Track Order</Button>
          <Button variant="secondary" href="/">Go home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <div className="rounded-3xl border border-success/30 bg-charcoal p-7 sm:p-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 size={40} className="shrink-0 text-success" aria-hidden />
          <div>
            <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
              Order placed successfully
            </h1>
            <p className="mt-1 text-sm text-muted">
              Order number{" "}
              <span className="font-mono font-bold text-gold">{order.orderNumber}</span> — save
              this for tracking and payment reference.
            </p>
          </div>
        </div>

        <dl className="mt-7 space-y-2.5 border-t border-line-soft pt-5 text-sm">
          <Row label="Order type">
            {order.orderType === "pickup" ? `Pickup — ${order.pickupSlot ?? "slot to be confirmed"}` : "Transport dispatch"}
          </Row>
          <Row label="Items">{order.items.map((i) => `${i.name} × ${i.quantity}`).join(", ")}</Row>
          <Row label="Taxable value">{formatINR(order.gst.taxableValue, true)}</Row>
          {order.discount > 0 && <Row label="Coupon discount">−{formatINR(order.discount)}</Row>}
          <Row label="GST">
            {order.gst.igst > 0
              ? `IGST ${formatINR(order.gst.igst, true)}`
              : `CGST ${formatINR(order.gst.cgst, true)} + SGST ${formatINR(order.gst.sgst, true)}`}
          </Row>
          <Row label="Grand total">
            <span className="font-display text-base font-extrabold text-gold">
              {formatINR(order.grandTotal, true)}
            </span>
          </Row>
          <Row label="Payment">{order.paymentMethod.replace(/-/g, " ")} • {order.paymentStatus}</Row>
          <Row label="Freight">{order.freightNote}</Row>
        </dl>

        <p className="mt-6 rounded-xl border border-line-soft bg-night/60 px-4 py-3 text-xs leading-relaxed text-muted">
          {PAYMENT_INSTRUCTIONS[order.paymentMethod] ?? ""} A confirmation is also sent on
          WhatsApp and email (integrations activate once configured in environment variables).
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Button href={`/track-order?order=${order.orderNumber}`}>Track this order</Button>
          <Button variant="whatsapp" href={paymentConfirmation(order.orderNumber)} external>
            Send payment confirmation
          </Button>
          <Button variant="secondary" href={orderStatus(order.orderNumber)} external>
            Ask status on WhatsApp
          </Button>
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        <Link href="/products" className="font-semibold text-ember hover:underline">
          Continue shopping →
        </Link>
      </p>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-6 gap-y-0.5">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium text-cream-dim">{children}</dd>
    </div>
  );
}
