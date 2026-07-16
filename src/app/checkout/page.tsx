"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { SelectInput, TextArea, TextInput } from "@/components/ui/Field";
import { EmptyState } from "@/components/ui/misc";
import { BUSINESS, INDIAN_STATES } from "@/lib/constants";
import { getProductById } from "@/lib/data/products";
import { availablePayments, validateCoupon } from "@/lib/payments";
import { findPack } from "@/lib/pricing";
import { summarise } from "@/lib/serviceability";
import { useStore } from "@/store/StoreProvider";
import { formatINR } from "@/lib/utils";
import type { PaymentMethod } from "@/lib/types";
import { cn } from "@/lib/utils";

const PICKUP_SLOTS = [
  "10:00 – 12:00",
  "12:00 – 14:00",
  "14:00 – 16:00",
  "16:00 – 18:00",
];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart, location, hydrated } = useStore();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    line1: "",
    line2: "",
    district: location?.district ?? "",
    stateCode: location?.stateCode ?? "UK",
    pin: location?.pin ?? "",
    gstin: "",
    pickupDate: "",
    pickupSlot: PICKUP_SLOTS[0],
    transportPreference: "",
    freightResponsibility: "to-pay" as "to-pay" | "customer" | "tbd",
    coupon: "",
    notes: "",
    payment: "" as PaymentMethod | "",
    ackAge: false,
    ackSafety: false,
    ackTerms: false,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fulfilment = location?.fulfilment ?? "pickup";
  const customerType = location?.customerType ?? "retail";
  const service = summarise(location);

  const lines = useMemo(
    () =>
      cart
        .map((line) => {
          const product = getProductById(line.productId);
          if (!product) return null;
          const pack = findPack(product, line.packKey);
          const unit = Math.round(
            product.retailPrice * pack.units * (1 - (pack.discountPct ?? 0) / 100),
          );
          return { line, product, pack, total: unit * line.quantity };
        })
        .filter((l): l is NonNullable<typeof l> => Boolean(l)),
    [cart],
  );
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const couponResult = form.coupon ? validateCoupon(form.coupon, subtotal) : null;
  const discount = couponResult?.valid ? couponResult.discount : 0;
  const gstEstimate = Math.round((subtotal - discount) * (BUSINESS.gstRate / 100));
  const estimatedTotal = subtotal - discount + gstEstimate;

  const paymentOptions = availablePayments({
    fulfilment,
    razorpayConfigured: false, // toggled server-side when keys exist
    creditAllowed: false, // credit surfaces only in the wholesale portal
  });

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!form.payment) {
      setError("Please choose a payment method.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: cart.map((l) => ({
            productId: l.productId,
            packKey: l.packKey,
            quantity: l.quantity,
          })),
          customer: { name: form.name, phone: form.phone, email: form.email || undefined },
          customerType,
          fulfilment,
          pickupSlot:
            fulfilment === "pickup"
              ? `${form.pickupDate || "Next working day"} ${form.pickupSlot}`
              : undefined,
          address:
            fulfilment === "delivery"
              ? {
                  line1: form.line1,
                  line2: form.line2 || undefined,
                  district: form.district,
                  stateCode: form.stateCode,
                  stateName:
                    INDIAN_STATES.find((s) => s.code === form.stateCode)?.name ?? form.stateCode,
                  pin: form.pin,
                  gstin: form.gstin || undefined,
                }
              : undefined,
          transportPreference: form.transportPreference || undefined,
          freightResponsibility: form.freightResponsibility,
          couponCode: form.coupon || undefined,
          notes: form.notes || undefined,
          paymentMethod: form.payment,
          location: {
            stateCode: location?.stateCode ?? form.stateCode,
            district: location?.district ?? form.district,
            pin: location?.pin ?? form.pin,
          },
          acknowledgements: { age: form.ackAge, safety: form.ackSafety, terms: form.ackTerms },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not place the order. Please review and retry.");
        return;
      }
      clearCart();
      router.push(`/checkout/confirmation?order=${encodeURIComponent(data.orderNumber)}`);
    } catch {
      setError("Network problem while placing the order — please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!hydrated) {
    return <div className="mx-auto max-w-5xl px-4 py-10"><div className="skeleton h-64 rounded-2xl" /></div>;
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="mb-8 font-display text-3xl font-extrabold">Checkout</h1>
        <EmptyState
          title="Nothing to checkout"
          detail="Your cart is empty. Add products first, or request a quotation for bulk requirements."
          action={{ label: "Browse products", href: "/products" }}
        />
      </div>
    );
  }

  if (!service.checkoutEnabled) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="mb-6 font-display text-3xl font-extrabold">Checkout</h1>
        <div className="rounded-2xl border border-warning/40 bg-warning/10 p-6 text-sm leading-relaxed text-warning">
          <p className="font-bold">Online checkout isn&apos;t enabled for your location / buyer type.</p>
          <p className="mt-2">
            {service.headline} Please use the quotation flow — our team confirms serviceability,
            legal permissions, pricing and freight before any payment.
          </p>
        </div>
        <div className="mt-6 flex gap-3">
          <Button href="/quote">Request a Quotation</Button>
          <Button variant="secondary" href="/cart">
            Back to cart
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-2 font-display text-3xl font-extrabold">Checkout</h1>
      <p className="mb-8 text-sm text-muted">
        {fulfilment === "pickup" ? "Pickup order" : "Transport dispatch order"} •{" "}
        {customerType === "retail" ? "Retail" : "Wholesale/trade"} • {service.dispatchEstimate}
      </p>

      <form onSubmit={placeOrder} className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          {/* Contact */}
          <section className="rounded-2xl border border-line-soft bg-charcoal p-5">
            <h2 className="mb-4 font-display text-lg font-bold">1. Contact Details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Full name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              <TextInput label="Mobile number" required inputMode="tel" placeholder="10-digit mobile" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
              <TextInput label="Email (for confirmation)" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="sm:col-span-2" />
            </div>
          </section>

          {/* Fulfilment */}
          <section className="rounded-2xl border border-line-soft bg-charcoal p-5">
            <h2 className="mb-4 font-display text-lg font-bold">
              2. {fulfilment === "pickup" ? "Pickup Details" : "Delivery & Transport"}
            </h2>
            {fulfilment === "pickup" ? (
              <div className="space-y-4">
                <p className="rounded-xl border border-line-soft bg-night/60 px-4 py-3 text-xs leading-relaxed text-muted">
                  Collect from: <span className="font-semibold text-cream-dim">{BUSINESS.address.line1}, {BUSINESS.address.district}, {BUSINESS.address.stateName} {BUSINESS.address.pin}</span>
                  <br />
                  {BUSINESS.timings}. Carry a valid ID; the order is released to the booking name/phone.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextInput label="Preferred pickup date" type="date" value={form.pickupDate} onChange={(e) => setForm((f) => ({ ...f, pickupDate: e.target.value }))} />
                  <SelectInput label="Preferred slot" value={form.pickupSlot} onChange={(e) => setForm((f) => ({ ...f, pickupSlot: e.target.value }))}>
                    {PICKUP_SLOTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </SelectInput>
                </div>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                <TextInput label="Address line 1" required value={form.line1} onChange={(e) => setForm((f) => ({ ...f, line1: e.target.value }))} className="sm:col-span-2" />
                <TextInput label="Address line 2" value={form.line2} onChange={(e) => setForm((f) => ({ ...f, line2: e.target.value }))} className="sm:col-span-2" />
                <TextInput label="City / District" required value={form.district} onChange={(e) => setForm((f) => ({ ...f, district: e.target.value }))} />
                <SelectInput label="State" required value={form.stateCode} onChange={(e) => setForm((f) => ({ ...f, stateCode: e.target.value }))}>
                  {INDIAN_STATES.map((s) => (
                    <option key={s.code} value={s.code}>{s.name}</option>
                  ))}
                </SelectInput>
                <TextInput label="PIN code" required inputMode="numeric" maxLength={6} value={form.pin} onChange={(e) => setForm((f) => ({ ...f, pin: e.target.value.replace(/\D/g, "") }))} />
                <TextInput label="GSTIN (for GST invoice input credit)" value={form.gstin} onChange={(e) => setForm((f) => ({ ...f, gstin: e.target.value.toUpperCase() }))} hint="Optional for retail, recommended for trade buyers" />
                <SelectInput label="Freight responsibility" value={form.freightResponsibility} onChange={(e) => setForm((f) => ({ ...f, freightResponsibility: e.target.value as typeof form.freightResponsibility }))}>
                  <option value="to-pay">Freight to-pay (pay transporter on delivery)</option>
                  <option value="customer">I will arrange my own transport</option>
                  <option value="tbd">Discuss with team before dispatch</option>
                </SelectInput>
                <TextInput label="Preferred transporter (optional)" value={form.transportPreference} onChange={(e) => setForm((f) => ({ ...f, transportPreference: e.target.value }))} hint="We dispatch only via approved transporters" />
              </div>
            )}
          </section>

          {/* Payment */}
          <section className="rounded-2xl border border-line-soft bg-charcoal p-5">
            <h2 className="mb-4 font-display text-lg font-bold">3. Payment Method</h2>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {paymentOptions.map((p) => (
                <label
                  key={p.value}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3",
                    form.payment === p.value
                      ? "border-ember bg-ember/10"
                      : "border-line bg-night/50 hover:border-muted",
                  )}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={p.value}
                    checked={form.payment === p.value}
                    onChange={() => setForm((f) => ({ ...f, payment: p.value }))}
                    className="mt-1 accent-[#ff7a1a]"
                  />
                  <span>
                    <span className="block text-sm font-bold">{p.label}</span>
                    <span className="block text-xs text-muted">{p.hint}</span>
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-faint">
              Wholesale orders default to advance payment. Administrator-approved credit appears
              only inside approved wholesale accounts. Razorpay activates automatically once API
              keys are configured.
            </p>
          </section>

          {/* Notes + acknowledgements */}
          <section className="rounded-2xl border border-line-soft bg-charcoal p-5">
            <h2 className="mb-4 font-display text-lg font-bold">4. Notes & Declarations</h2>
            <TextArea label="Order notes (optional)" value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} placeholder="Landmark, timing constraints, special instructions…" />
            <div className="mt-4 space-y-2.5 text-sm">
              <Ack checked={form.ackAge} onChange={(v) => setForm((f) => ({ ...f, ackAge: v }))}>
                I confirm I am 18 years or older and legally permitted to purchase fireworks in my area.
              </Ack>
              <Ack checked={form.ackSafety} onChange={(v) => setForm((f) => ({ ...f, ackSafety: v }))}>
                I have read the <Link href="/safety" className="text-ember underline underline-offset-2">Safety Guide</Link> and will follow all product instructions and local rules.
              </Ack>
              <Ack checked={form.ackTerms} onChange={(v) => setForm((f) => ({ ...f, ackTerms: v }))}>
                I accept the <Link href="/policies/terms" className="text-ember underline underline-offset-2">Terms &amp; Conditions</Link>, <Link href="/policies/payment" className="text-ember underline underline-offset-2">Payment</Link>, <Link href="/policies/shipping" className="text-ember underline underline-offset-2">Shipping &amp; Pickup</Link> and <Link href="/policies/cancellation" className="text-ember underline underline-offset-2">Cancellation</Link> policies.
              </Ack>
            </div>
          </section>
        </div>

        {/* Summary rail */}
        <aside className="h-fit space-y-4 rounded-2xl border border-line-soft bg-charcoal p-5 lg:sticky lg:top-40">
          <h2 className="font-display text-lg font-bold">Order Summary</h2>
          <ul className="max-h-56 space-y-2 overflow-y-auto scrollbar-slim pr-1 text-sm">
            {lines.map(({ line, product, pack, total }) => (
              <li key={`${line.productId}-${line.packKey}`} className="flex justify-between gap-3">
                <span className="min-w-0 truncate text-cream-dim">
                  {product.name} <span className="text-faint">× {line.quantity} ({pack.label})</span>
                </span>
                <span className="shrink-0 font-semibold">{formatINR(total)}</span>
              </li>
            ))}
          </ul>

          <div className="flex gap-2">
            <label htmlFor="coupon" className="sr-only">Coupon code</label>
            <input
              id="coupon"
              placeholder="Coupon code (try DIWALI5)"
              value={form.coupon}
              onChange={(e) => setForm((f) => ({ ...f, coupon: e.target.value.toUpperCase() }))}
              className="w-full rounded-full border border-line bg-night/60 px-4 py-2 text-xs"
            />
          </div>
          {couponResult && (
            <p className={cn("text-xs font-semibold", couponResult.valid ? "text-success" : "text-danger")} role="status">
              {couponResult.valid
                ? `Coupon applied — you save ${formatINR(couponResult.discount)}`
                : couponResult.reason}
            </p>
          )}

          <dl className="space-y-2 border-t border-line-soft pt-3 text-sm">
            <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{formatINR(subtotal)}</dd></div>
            {discount > 0 && (
              <div className="flex justify-between text-success"><dt>Coupon discount</dt><dd>−{formatINR(discount)}</dd></div>
            )}
            <div className="flex justify-between"><dt className="text-muted">GST estimate</dt><dd>{formatINR(gstEstimate)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Freight</dt><dd className="text-right text-xs text-muted">{fulfilment === "pickup" ? "Nil (pickup)" : "As per transport terms"}</dd></div>
            <div className="flex justify-between border-t border-line-soft pt-2 text-base">
              <dt className="font-bold">Estimated total</dt>
              <dd className="font-display font-extrabold text-gold">{formatINR(estimatedTotal)}</dd>
            </div>
          </dl>

          {error && (
            <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-2.5 text-xs font-semibold text-danger">
              {error}
            </p>
          )}

          <Button size="lg" className="w-full" type="submit" disabled={busy || !form.ackAge || !form.ackSafety || !form.ackTerms}>
            {busy ? "Placing order…" : "Place Order"}
          </Button>
          <p className="text-center text-[11px] text-faint">
            Prices are re-verified on our server. You&apos;ll get WhatsApp + email confirmation
            with payment details.
          </p>
        </aside>
      </form>
    </div>
  );
}

function Ack({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-cream-dim">
      <input
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-[#ff7a1a]"
      />
      <span>{children}</span>
    </label>
  );
}
