"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/Field";
import { formatDateTime, formatINR, cn } from "@/lib/utils";

interface TrackResult {
  orderNumber: string;
  status: string;
  orderType: string;
  placedAt: string;
  updatedAt: string;
  pickupSlot?: string;
  grandTotal: number;
  paymentStatus: string;
  timeline: { status: string; at: string; note?: string }[];
  items: { name: string; quantity: number; packLabel: string }[];
}

function TrackForm() {
  const params = useSearchParams();
  const [orderNumber, setOrderNumber] = useState(params.get("order") ?? "");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackResult | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(
        `/api/track?order=${encodeURIComponent(orderNumber)}&phone=${encodeURIComponent(phone)}`,
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not find that order.");
        return;
      }
      setResult(data.order);
    } catch {
      setError("Network problem — please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form onSubmit={submit} className="mt-8 grid gap-4 rounded-2xl border border-line-soft bg-charcoal p-6 sm:grid-cols-[1fr_1fr_auto]">
        <TextInput
          label="Order number"
          required
          placeholder="e.g. CA-2026-1001"
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
        />
        <TextInput
          label="Registered mobile"
          required
          inputMode="tel"
          placeholder="10-digit mobile used on the order"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <div className="self-end">
          <Button size="lg" type="submit" disabled={busy}>
            {busy ? "Checking…" : "Track"}
          </Button>
        </div>
      </form>
      <p className="mt-2 text-xs text-faint">
        Demo hint: try CA-2026-1001 with phone 0000000002 (placeholder order).
      </p>

      {error && (
        <p role="alert" className="mt-5 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm font-semibold text-danger">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-8 rounded-2xl border border-line-soft bg-charcoal p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-sm font-bold text-gold">{result.orderNumber}</p>
              <p className="text-xs text-muted">
                Placed {formatDateTime(result.placedAt)} • {result.orderType}
                {result.pickupSlot && ` • Slot: ${result.pickupSlot}`}
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-lg font-extrabold">{formatINR(result.grandTotal)}</p>
              <p className={cn("text-xs font-bold", result.paymentStatus === "paid" ? "text-success" : "text-warning")}>
                Payment {result.paymentStatus}
              </p>
            </div>
          </div>

          <ol className="relative mt-6 space-y-5 border-l border-line pl-6">
            {result.timeline.map((t, i) => {
              const latest = i === result.timeline.length - 1;
              return (
                <li key={`${t.status}-${t.at}`} className="relative">
                  <span
                    className={cn(
                      "absolute -left-[30px] top-0.5 h-3 w-3 rounded-full border-2",
                      latest ? "border-ember bg-ember" : "border-line bg-night",
                    )}
                    aria-hidden
                  />
                  <p className={cn("text-sm font-bold capitalize", latest && "text-ember")}>
                    {t.status.replace(/-/g, " ")}
                  </p>
                  <p className="text-xs text-muted">
                    {formatDateTime(t.at)}
                    {t.note && ` — ${t.note}`}
                  </p>
                </li>
              );
            })}
          </ol>

          <ul className="mt-6 border-t border-line-soft pt-4 text-sm text-cream-dim">
            {result.items.map((i) => (
              <li key={i.name}>
                {i.name} × {i.quantity} ({i.packLabel})
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export default function TrackOrderPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-gold">
        <PackageSearch size={14} aria-hidden /> Order status
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">Track Your Order</h1>
      <p className="mt-2 text-sm text-muted">
        Enter your order number and the mobile number used when ordering — pickup and dispatch
        milestones update here.
      </p>
      <Suspense>
        <TrackForm />
      </Suspense>
    </div>
  );
}
