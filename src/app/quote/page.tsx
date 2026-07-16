"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { SelectInput, TextArea, TextInput } from "@/components/ui/Field";
import { INDIAN_STATES } from "@/lib/constants";
import { getProduct, getProductById } from "@/lib/data/products";
import { useStore } from "@/store/StoreProvider";

function QuoteForm() {
  const params = useSearchParams();
  const { enquiry, clearEnquiry, location } = useStore();

  // Seed items from the enquiry basket, or from ?product=slug&qty=n.
  const seededLines = useMemo(() => {
    const directSlug = params.get("product");
    if (directSlug) {
      const product = getProduct(directSlug);
      if (product) {
        return [
          {
            productId: product.id,
            packKey: product.packSizes[0].key,
            quantity: Math.max(1, Number(params.get("qty")) || product.moqWholesale),
          },
        ];
      }
    }
    return enquiry.map((l) => ({ productId: l.productId, packKey: l.packKey, quantity: l.quantity }));
  }, [params, enquiry]);

  const [form, setForm] = useState({
    businessName: "",
    contactName: "",
    phone: "",
    email: "",
    stateCode: location?.stateCode ?? "UK",
    district: location?.district ?? "",
    message: "",
  });
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [quoteNumber, setQuoteNumber] = useState<string | null>(null);

  const items = seededLines
    .map((l) => ({ ...l, product: getProductById(l.productId) }))
    .filter((l) => l.product);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setState("busy");
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          lines: seededLines,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not submit the request.");
        setState("error");
        return;
      }
      setQuoteNumber(data.quoteNumber);
      clearEnquiry();
    } catch {
      setError("Network problem — please try again.");
      setState("error");
    } finally {
      if (state === "busy") setState("idle");
    }
  }

  if (quoteNumber) {
    return (
      <div className="rounded-3xl border border-success/30 bg-charcoal p-8 text-center">
        <p className="text-5xl" aria-hidden>🧨</p>
        <h2 className="mt-4 font-display text-2xl font-extrabold">Quotation request received</h2>
        <p className="mt-2 text-sm text-muted">
          Reference <span className="font-mono font-bold text-gold">{quoteNumber}</span> — our
          wholesale team will respond with prices, freight terms and validity, usually within one
          working day.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button href="/products">Continue browsing</Button>
          <Button variant="secondary" href="/wholesale">
            Wholesale info
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-4 rounded-2xl border border-line-soft bg-charcoal p-5">
        <h2 className="font-display text-lg font-bold">Your details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="Business / your name" value={form.businessName} onChange={(e) => setForm((f) => ({ ...f, businessName: e.target.value }))} />
          <TextInput label="Contact person" required value={form.contactName} onChange={(e) => setForm((f) => ({ ...f, contactName: e.target.value }))} />
          <TextInput label="Mobile number" required inputMode="tel" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          <TextInput label="Email" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          <SelectInput label="State" required value={form.stateCode} onChange={(e) => setForm((f) => ({ ...f, stateCode: e.target.value }))}>
            {INDIAN_STATES.map((s) => (
              <option key={s.code} value={s.code}>{s.name}</option>
            ))}
          </SelectInput>
          <TextInput label="City / District" required value={form.district} onChange={(e) => setForm((f) => ({ ...f, district: e.target.value }))} />
        </div>
        <TextArea
          label="Requirement details"
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          placeholder="Quantities, event date, delivery town, transport preference, target budget…"
        />
        {error && (
          <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-2.5 text-xs font-semibold text-danger">
            {error}
          </p>
        )}
        <Button size="lg" type="submit" disabled={state === "busy" || items.length === 0}>
          {state === "busy" ? "Submitting…" : "Submit Quotation Request"}
        </Button>
        {items.length === 0 && (
          <p className="text-xs text-warning">
            Add products first — use “Add to Enquiry” on products or the{" "}
            <Link href="/enquiry" className="underline">enquiry basket</Link>.
          </p>
        )}
      </div>

      <aside className="h-fit rounded-2xl border border-line-soft bg-charcoal p-5">
        <h2 className="mb-3 font-display text-lg font-bold">Items to quote ({items.length})</h2>
        {items.length === 0 ? (
          <p className="text-sm text-muted">
            Your enquiry basket is empty. Products you add via “Add to Enquiry” appear here.
          </p>
        ) : (
          <ul className="space-y-2.5 text-sm">
            {items.map((l) => (
              <li key={`${l.productId}-${l.packKey}`} className="flex justify-between gap-3 border-b border-line-soft pb-2">
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{l.product!.name}</span>
                  <span className="text-xs text-muted">SKU {l.product!.sku}</span>
                </span>
                <span className="shrink-0 text-xs text-muted">× {l.quantity}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-[11px] leading-relaxed text-faint">
          Quotations include product prices, GST, freight notes, validity period and payment
          terms. No payment is taken at this stage.
        </p>
      </aside>
    </form>
  );
}

export default function QuotePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-2 font-display text-3xl font-extrabold">Request a Quotation</h1>
      <p className="mb-8 max-w-2xl text-sm text-muted">
        For wholesale cartons, bulk deals, events and any location where online checkout is
        disabled — tell us what you need and we&apos;ll quote it properly.
      </p>
      <Suspense>
        <QuoteForm />
      </Suspense>
    </div>
  );
}
