import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { getDb, listOrdersForUser } from "@/lib/server/store";
import { formatINR, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/misc";

export default async function AccountOverview() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const orders = listOrdersForUser(user.id);
  const profile = getDb().wholesaleProfiles.get(user.id);
  const recent = orders.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Orders placed" value={String(orders.length)} />
        <StatCard
          label="Account type"
          value={
            profile?.status === "approved"
              ? `Wholesale (${profile.tier})`
              : user.role === "admin"
                ? "Administrator"
                : "Retail"
          }
        />
        <StatCard
          label="Wholesale status"
          value={profile ? profile.status : "Not applied"}
        />
      </div>

      <section className="rounded-2xl border border-line-soft bg-charcoal p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold">Recent Orders</h2>
          <Link href="/account/orders" className="text-xs font-semibold text-ember hover:underline">
            View all →
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="text-sm text-muted">
            No orders yet.{" "}
            <Link href="/products" className="font-semibold text-ember hover:underline">
              Start shopping
            </Link>
          </p>
        ) : (
          <ul className="divide-y divide-line-soft">
            {recent.map((o) => (
              <li key={o.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <p className="font-mono text-sm font-bold text-gold">{o.orderNumber}</p>
                  <p className="text-xs text-muted">
                    {formatDate(o.placedAt)} • {o.items.length} item(s)
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge kind="neutral">{o.status.replace(/-/g, " ")}</Badge>
                  <span className="font-display font-extrabold">{formatINR(o.grandTotal)}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {!profile && user.role !== "admin" && (
        <section className="rounded-2xl border border-gold/30 bg-gold/5 p-5">
          <h2 className="font-display text-lg font-bold text-gold">Buying for a business?</h2>
          <p className="mt-1.5 text-sm text-muted">
            Apply for a wholesale account to unlock slab pricing, carton quantities, quotations
            and GST statements.
          </p>
          <Link
            href="/wholesale/register"
            className="mt-4 inline-block rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-night hover:bg-ember"
          >
            Apply for Wholesale
          </Link>
        </section>
      )}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line-soft bg-charcoal p-5">
      <p className="text-xs font-bold uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-1.5 font-display text-xl font-extrabold capitalize">{value}</p>
    </div>
  );
}
