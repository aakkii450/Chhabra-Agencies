"use client";

/** Small client-side admin controls that PATCH APIs and refresh the page. */

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { OrderStatus, WholesaleTier } from "@/lib/types";
import { cn } from "@/lib/utils";

const ORDER_STATUSES: OrderStatus[] = [
  "new", "payment-pending", "payment-received", "processing", "ready-for-pickup",
  "transport-booked", "dispatched", "delivered", "completed", "cancelled", "on-hold",
];

export function OrderStatusSelect({ orderId, current }: { orderId: string; current: OrderStatus }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function update(status: OrderStatus) {
    setBusy(true);
    await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, status }),
    });
    setBusy(false);
    router.refresh();
  }

  return (
    <select
      aria-label="Order status"
      value={current}
      disabled={busy}
      onChange={(e) => update(e.target.value as OrderStatus)}
      className="rounded-full border border-line bg-night/70 px-3 py-1.5 text-xs font-semibold capitalize disabled:opacity-50"
    >
      {ORDER_STATUSES.map((s) => (
        <option key={s} value={s}>
          {s.replace(/-/g, " ")}
        </option>
      ))}
    </select>
  );
}

export function WholesaleActions({
  userId,
  status,
  tier,
  creditEnabled,
  creditLimit,
}: {
  userId: string;
  status: string;
  tier: WholesaleTier;
  creditEnabled: boolean;
  creditLimit: number;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function act(payload: Record<string, unknown>) {
    setBusy(true);
    await fetch("/api/admin/wholesale", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, ...payload }),
    });
    setBusy(false);
    router.refresh();
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {status === "pending" && (
        <>
          <ActionBtn tone="ok" disabled={busy} onClick={() => act({ action: "approve" })}>
            Approve
          </ActionBtn>
          <ActionBtn tone="bad" disabled={busy} onClick={() => act({ action: "reject" })}>
            Reject
          </ActionBtn>
        </>
      )}
      {status === "approved" && (
        <>
          <select
            aria-label="Price tier"
            value={tier}
            disabled={busy}
            onChange={(e) =>
              act({
                action: "set-tier",
                tier: e.target.value,
                tierDiscountPct: e.target.value === "platinum" ? 5 : e.target.value === "gold" ? 3 : 0,
              })
            }
            className="rounded-full border border-line bg-night/70 px-3 py-1.5 text-xs font-semibold"
          >
            <option value="silver">Silver (+0%)</option>
            <option value="gold">Gold (+3%)</option>
            <option value="platinum">Platinum (+5%)</option>
          </select>
          <ActionBtn
            disabled={busy}
            onClick={() => {
              const limitStr = creditEnabled
                ? null
                : window.prompt("Credit limit (₹) for this account:", String(creditLimit || 100000));
              if (!creditEnabled && limitStr === null) return;
              act({
                action: "set-credit",
                creditEnabled: !creditEnabled,
                creditLimit: limitStr ? Number(limitStr) || 0 : creditLimit,
              });
            }}
          >
            {creditEnabled ? "Disable credit" : "Enable credit…"}
          </ActionBtn>
          <ActionBtn tone="bad" disabled={busy} onClick={() => act({ action: "block" })}>
            Block
          </ActionBtn>
        </>
      )}
      {status === "blocked" && (
        <ActionBtn tone="ok" disabled={busy} onClick={() => act({ action: "approve" })}>
          Unblock & approve
        </ActionBtn>
      )}
    </div>
  );
}

export function ReviewModeration({ reviewId }: { reviewId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function moderate(status: "approved" | "rejected") {
    setBusy(true);
    await fetch("/api/admin/reviews", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reviewId, status }),
    });
    setBusy(false);
    router.refresh();
  }

  return (
    <div className="flex gap-2">
      <ActionBtn tone="ok" disabled={busy} onClick={() => moderate("approved")}>
        Approve
      </ActionBtn>
      <ActionBtn tone="bad" disabled={busy} onClick={() => moderate("rejected")}>
        Reject
      </ActionBtn>
    </div>
  );
}

function ActionBtn({
  tone,
  disabled,
  onClick,
  children,
}: {
  tone?: "ok" | "bad";
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1.5 text-xs font-bold disabled:opacity-40",
        tone === "ok" && "border-success/50 text-success hover:bg-success/10",
        tone === "bad" && "border-danger/50 text-danger hover:bg-danger/10",
        !tone && "border-line text-cream-dim hover:border-gold hover:text-gold",
      )}
    >
      {children}
    </button>
  );
}
