"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SelectInput, TextInput } from "@/components/ui/Field";
import { INDIAN_STATES } from "@/lib/constants";

export function AddressForm() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    label: "Home",
    name: "",
    phone: "",
    line1: "",
    line2: "",
    district: "",
    stateCode: "UK",
    pin: "",
    gstin: "",
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/account/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not save the address.");
        return;
      }
      setOpen(false);
      router.refresh();
    } catch {
      setError("Network problem — please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <Button variant="outline" onClick={() => setOpen(true)}>
        + Add new address
      </Button>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-line-soft bg-charcoal p-5">
      <h2 className="font-display text-lg font-bold">New Address</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectInput label="Label" value={form.label} onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}>
          <option>Home</option>
          <option>Shop</option>
          <option>Godown</option>
          <option>Office</option>
        </SelectInput>
        <TextInput label="Receiver name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        <TextInput label="Phone" required inputMode="tel" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
        <TextInput label="PIN code" required maxLength={6} inputMode="numeric" value={form.pin} onChange={(e) => setForm((f) => ({ ...f, pin: e.target.value.replace(/\D/g, "") }))} />
        <TextInput label="Address line 1" required value={form.line1} onChange={(e) => setForm((f) => ({ ...f, line1: e.target.value }))} className="sm:col-span-2" />
        <TextInput label="Address line 2" value={form.line2} onChange={(e) => setForm((f) => ({ ...f, line2: e.target.value }))} className="sm:col-span-2" />
        <TextInput label="City / District" required value={form.district} onChange={(e) => setForm((f) => ({ ...f, district: e.target.value }))} />
        <SelectInput label="State" required value={form.stateCode} onChange={(e) => setForm((f) => ({ ...f, stateCode: e.target.value }))}>
          {INDIAN_STATES.map((s) => (
            <option key={s.code} value={s.code}>{s.name}</option>
          ))}
        </SelectInput>
        <TextInput label="GSTIN (optional)" value={form.gstin} onChange={(e) => setForm((f) => ({ ...f, gstin: e.target.value.toUpperCase() }))} />
      </div>
      {error && (
        <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-2.5 text-xs font-semibold text-danger">
          {error}
        </p>
      )}
      <div className="flex gap-3">
        <Button type="submit" disabled={busy}>
          {busy ? "Saving…" : "Save address"}
        </Button>
        <Button variant="ghost" onClick={() => setOpen(false)}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
