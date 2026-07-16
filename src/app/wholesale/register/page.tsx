"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SelectInput, TextArea, TextInput } from "@/components/ui/Field";
import { CUSTOMER_TYPES, INDIAN_STATES } from "@/lib/constants";

const VOLUMES = [
  "Under ₹1 lakh / season",
  "₹1–5 lakh / season",
  "₹5–10 lakh / season",
  "₹10–25 lakh / season",
  "₹25 lakh+ / season",
];

const TRANSPORT = [
  "Approved transporter — freight to-pay",
  "Approved transporter — freight in invoice",
  "I will arrange my own transport",
  "Pickup from Gadarpur godown",
];

export default function WholesaleRegisterPage() {
  const [form, setForm] = useState({
    businessName: "",
    contactPerson: "",
    mobile: "",
    whatsapp: "",
    email: "",
    gstin: "",
    address: "",
    stateCode: "UK",
    district: "",
    pin: "",
    customerType: "wholesaler",
    expectedVolume: VOLUMES[1],
    businessCategory: "",
    documentName: "",
    preferredTransport: TRANSPORT[0],
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/wholesale/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not submit the application.");
        return;
      }
      setDone(true);
    } catch {
      setError("Network problem — please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p className="text-5xl" aria-hidden>🤝</p>
        <h1 className="mt-5 font-display text-3xl font-extrabold">Application received</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Thank you — our team verifies wholesale applications within 1–2 working days. You&apos;ll
          get a WhatsApp/email confirmation once approved, after which slab prices unlock on
          login. No credit is enabled by default; advance payment applies unless specifically
          agreed.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Button href="/category/wholesale">Browse wholesale range</Button>
          <Button variant="secondary" href="/login">Sign in</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-3xl font-extrabold">Wholesale Registration</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        For shops, distributors and event businesses. Approval is manual — we verify GSTIN and
        business details before enabling wholesale pricing.
      </p>

      <form onSubmit={submit} className="mt-8 space-y-7">
        <section className="rounded-2xl border border-line-soft bg-charcoal p-5">
          <h2 className="mb-4 font-display text-lg font-bold">Business Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Business name" required value={form.businessName} onChange={(e) => setForm((f) => ({ ...f, businessName: e.target.value }))} />
            <TextInput label="Proprietor / contact person" required value={form.contactPerson} onChange={(e) => setForm((f) => ({ ...f, contactPerson: e.target.value }))} />
            <TextInput label="Mobile number" required inputMode="tel" value={form.mobile} onChange={(e) => setForm((f) => ({ ...f, mobile: e.target.value }))} />
            <TextInput label="WhatsApp number" inputMode="tel" hint="Leave blank if same as mobile" value={form.whatsapp} onChange={(e) => setForm((f) => ({ ...f, whatsapp: e.target.value }))} />
            <TextInput label="Email" type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
            <TextInput label="GSTIN" required placeholder="05ABCDE1234F1Z5" value={form.gstin} onChange={(e) => setForm((f) => ({ ...f, gstin: e.target.value.toUpperCase() }))} />
            <SelectInput label="Customer type" required value={form.customerType} onChange={(e) => setForm((f) => ({ ...f, customerType: e.target.value }))}>
              {CUSTOMER_TYPES.filter((t) => t.value !== "retail").map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </SelectInput>
            <TextInput label="Existing business category" required placeholder="e.g. General store, event management" value={form.businessCategory} onChange={(e) => setForm((f) => ({ ...f, businessCategory: e.target.value }))} />
          </div>
        </section>

        <section className="rounded-2xl border border-line-soft bg-charcoal p-5">
          <h2 className="mb-4 font-display text-lg font-bold">Location</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextArea label="Business address" required value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} className="sm:col-span-2" />
            <SelectInput label="State" required value={form.stateCode} onChange={(e) => setForm((f) => ({ ...f, stateCode: e.target.value }))}>
              {INDIAN_STATES.map((s) => (
                <option key={s.code} value={s.code}>{s.name}</option>
              ))}
            </SelectInput>
            <TextInput label="District" required value={form.district} onChange={(e) => setForm((f) => ({ ...f, district: e.target.value }))} />
            <TextInput label="PIN code" required maxLength={6} inputMode="numeric" value={form.pin} onChange={(e) => setForm((f) => ({ ...f, pin: e.target.value.replace(/\D/g, "") }))} />
          </div>
        </section>

        <section className="rounded-2xl border border-line-soft bg-charcoal p-5">
          <h2 className="mb-4 font-display text-lg font-bold">Trade Profile</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectInput label="Expected purchase volume" value={form.expectedVolume} onChange={(e) => setForm((f) => ({ ...f, expectedVolume: e.target.value }))}>
              {VOLUMES.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </SelectInput>
            <SelectInput label="Preferred transport method" value={form.preferredTransport} onChange={(e) => setForm((f) => ({ ...f, preferredTransport: e.target.value }))}>
              {TRANSPORT.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </SelectInput>
            <div className="sm:col-span-2">
              <label htmlFor="doc" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                Identity / business document
              </label>
              <input
                id="doc"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setForm((f) => ({ ...f, documentName: e.target.files?.[0]?.name ?? "" }))}
                className="block w-full rounded-xl border border-line bg-night/60 px-4 py-2.5 text-xs text-muted file:mr-3 file:rounded-full file:border-0 file:bg-ash file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-cream"
              />
              <p className="mt-1.5 text-[11px] text-faint">
                GST certificate, trade licence or shop registration (PDF/JPG/PNG, max 5 MB). In
                this demo the file name is recorded; secure upload storage connects via
                environment variables.
              </p>
            </div>
          </div>
        </section>

        {error && (
          <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm font-semibold text-danger">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <Button size="lg" type="submit" disabled={busy}>
            {busy ? "Submitting…" : "Submit Application"}
          </Button>
          <p className="text-xs text-muted">
            By applying you accept our{" "}
            <Link href="/policies/terms" className="text-ember underline underline-offset-2">terms</Link>.
            Approval is at Chhabra Agencies&apos; discretion.
          </p>
        </div>
      </form>
    </div>
  );
}
