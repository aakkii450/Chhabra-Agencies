import Link from "next/link";
import { getDb } from "@/lib/server/store";
import { PRODUCTS } from "@/lib/data/products";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default function AdminOverview() {
  const db = getDb();
  const orders = [...db.orders.values()];
  const today = new Date().toISOString().slice(0, 10);

  const todaysOrders = orders.filter((o) => o.placedAt.startsWith(today));
  const retailSales = orders
    .filter((o) => o.customerType === "retail" && o.paymentStatus === "paid")
    .reduce((s, o) => s + o.grandTotal, 0);
  const wholesaleSales = orders
    .filter((o) => o.customerType !== "retail" && o.paymentStatus === "paid")
    .reduce((s, o) => s + o.grandTotal, 0);
  const pendingQuotes = [...db.quotations.values()].filter((q) => q.status === "pending");
  const pendingApprovals = [...db.wholesaleProfiles.values()].filter((p) => p.status === "pending");
  const pendingPayments = orders.filter((o) => o.paymentStatus === "pending");
  const lowStock = PRODUCTS.filter((p) => p.stock > 0 && p.stock <= p.lowStockThreshold);
  const outOfStock = PRODUCTS.filter((p) => p.stock === 0);
  const openEnquiries = [...db.enquiries.values()].filter((e) => e.status === "open");
  const pendingReviews = [...db.reviews.values()].filter((r) => r.status === "pending");
  const diwaliBookings = orders.filter((o) => o.notes?.toLowerCase().includes("diwali"));

  const topSelling = [...PRODUCTS].sort((a, b) => b.soldCount - a.soldCount).slice(0, 5);

  // Location-wise demand from order addresses / pickup state.
  const demand = new Map<string, number>();
  for (const o of orders) {
    const state = o.address?.stateName ?? "Uttarakhand (pickup)";
    demand.set(state, (demand.get(state) ?? 0) + o.grandTotal);
  }

  return (
    <div className="space-y-8">
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Stat label="Today's orders" value={String(todaysOrders.length)} href="/admin/orders" />
        <Stat label="Retail sales (paid)" value={formatINR(retailSales)} />
        <Stat label="Wholesale sales (paid)" value={formatINR(wholesaleSales)} />
        <Stat label="Pending payments" value={String(pendingPayments.length)} href="/admin/orders" tone={pendingPayments.length ? "warn" : undefined} />
        <Stat label="Pending quotations" value={String(pendingQuotes.length)} href="/admin/quotes" tone={pendingQuotes.length ? "warn" : undefined} />
        <Stat label="Wholesale approvals" value={String(pendingApprovals.length)} href="/admin/wholesale" tone={pendingApprovals.length ? "warn" : undefined} />
        <Stat label="Open enquiries" value={String(openEnquiries.length)} href="/admin/enquiries" />
        <Stat label="Reviews to moderate" value={String(pendingReviews.length)} href="/admin/enquiries" />
        <Stat label="Low-stock products" value={String(lowStock.length)} href="/admin/products" tone={lowStock.length ? "warn" : undefined} />
        <Stat label="Out of stock" value={String(outOfStock.length)} href="/admin/products" tone={outOfStock.length ? "bad" : undefined} />
        <Stat label="Diwali bookings" value={String(diwaliBookings.length)} />
        <Stat label="Abandoned carts" value="—" hint="Populates with analytics integration" />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-line-soft bg-charcoal p-5">
          <h2 className="mb-3 font-display text-lg font-bold">Top-Selling Products</h2>
          <ol className="space-y-2 text-sm">
            {topSelling.map((p, i) => (
              <li key={p.id} className="flex items-center justify-between gap-3">
                <span className="min-w-0 truncate">
                  <span className="mr-2 font-display font-extrabold text-ember">{i + 1}</span>
                  {p.name}
                </span>
                <span className="shrink-0 text-xs text-muted">{p.soldCount.toLocaleString("en-IN")} sold</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-2xl border border-line-soft bg-charcoal p-5">
          <h2 className="mb-3 font-display text-lg font-bold">Location-wise Demand</h2>
          {demand.size === 0 ? (
            <p className="text-sm text-muted">No orders yet.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {[...demand.entries()]
                .sort((a, b) => b[1] - a[1])
                .map(([state, value]) => (
                  <li key={state} className="flex items-center justify-between gap-3">
                    <span>{state}</span>
                    <span className="font-semibold text-gold">{formatINR(value)}</span>
                  </li>
                ))}
            </ul>
          )}
        </section>
      </div>

      <section className="rounded-2xl border border-line-soft bg-charcoal p-5">
        <h2 className="mb-3 font-display text-lg font-bold">Recent Audit Log</h2>
        {db.auditLog.length === 0 ? (
          <p className="text-sm text-muted">No admin actions recorded yet this session.</p>
        ) : (
          <ul className="space-y-1.5 text-xs text-muted">
            {db.auditLog.slice(0, 12).map((l) => (
              <li key={l.id}>
                <span className="text-faint">{l.at.slice(11, 19)}</span>{" "}
                <span className="font-semibold text-cream-dim">{l.actor}</span> — {l.action}{" "}
                <span className="text-gold">{l.entity}</span> {l.detail}
              </li>
            ))}
          </ul>
        )}
        <Link href="/api/exports/audit" className="mt-3 inline-block text-xs font-semibold text-ember hover:underline">
          Download full audit log (CSV) →
        </Link>
      </section>
    </div>
  );
}

function Stat({
  label,
  value,
  href,
  hint,
  tone,
}: {
  label: string;
  value: string;
  href?: string;
  hint?: string;
  tone?: "warn" | "bad";
}) {
  const body = (
    <div className="h-full rounded-2xl border border-line-soft bg-charcoal p-4 transition-colors hover:border-line">
      <p className="text-[11px] font-bold uppercase tracking-wide text-muted">{label}</p>
      <p
        className={
          tone === "bad"
            ? "mt-1 font-display text-xl font-extrabold text-danger"
            : tone === "warn"
              ? "mt-1 font-display text-xl font-extrabold text-warning"
              : "mt-1 font-display text-xl font-extrabold"
        }
      >
        {value}
      </p>
      {hint && <p className="mt-0.5 text-[10px] text-faint">{hint}</p>}
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}
