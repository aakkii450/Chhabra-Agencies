import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertTriangle, BadgeCheck, Clock, FileDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/misc";
import { getSessionUser } from "@/lib/auth/session";
import { getDb, listOrdersForUser } from "@/lib/server/store";
import { formatINR, formatDate } from "@/lib/utils";

export default async function WholesaleDashboard() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/account/wholesale");

  const db = getDb();
  const profile = db.wholesaleProfiles.get(user.id);
  const orders = listOrdersForUser(user.id).filter(
    (o) => o.customerType !== "retail" || o.orderType === "transport",
  );
  const quotes = [...db.quotations.values()].filter((q) => q.userId === user.id);

  if (!profile) {
    return (
      <div className="rounded-2xl border border-gold/30 bg-gold/5 p-8 text-center">
        <h2 className="font-display text-xl font-extrabold text-gold">No wholesale account yet</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Apply for a wholesale account to unlock slab pricing, carton quantities, quotations,
          statements and an account manager.
        </p>
        <Button className="mt-5" href="/wholesale/register">
          Apply for Wholesale Account
        </Button>
      </div>
    );
  }

  if (profile.status !== "approved") {
    return (
      <div className="rounded-2xl border border-warning/40 bg-warning/10 p-8 text-center">
        <Clock size={36} className="mx-auto text-warning" aria-hidden />
        <h2 className="mt-4 font-display text-xl font-extrabold">
          Application {profile.status === "pending" ? "under review" : profile.status}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          {profile.status === "pending"
            ? `We received your application for ${profile.businessName} on ${formatDate(profile.appliedAt)}. Verification usually takes 1–2 working days.`
            : profile.status === "blocked"
              ? "This account is currently blocked. Please contact the wholesale desk to resolve outstanding matters."
              : "This application was not approved. You may reapply with corrected details or contact us for clarification."}
        </p>
      </div>
    );
  }

  const availableCredit = Math.max(0, profile.creditLimit - profile.creditUsed);

  return (
    <div className="space-y-6">
      {/* Status card */}
      <section className="rounded-2xl border border-gold/30 bg-charcoal p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 font-display text-lg font-extrabold">
              <BadgeCheck size={18} className="text-success" aria-hidden />
              {profile.businessName}
            </p>
            <p className="mt-0.5 text-xs text-muted">
              GSTIN {profile.gstin} • {profile.district}, {profile.stateCode} • Member since{" "}
              {formatDate(profile.appliedAt)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge kind="best-seller">{profile.tier} tier</Badge>
            {profile.tierDiscountPct + profile.customerDiscountPct > 0 && (
              <Badge kind="new">extra −{profile.tierDiscountPct + profile.customerDiscountPct}%</Badge>
            )}
          </div>
        </div>
      </section>

      {/* Credit / outstanding */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Orders (this account)" value={String(orders.length)} />
        <Stat label="Quotations" value={String(quotes.length)} />
        {profile.creditEnabled ? (
          <div className="rounded-2xl border border-line-soft bg-charcoal p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Credit line (admin-approved)</p>
            <p className="mt-1.5 font-display text-xl font-extrabold">
              {formatINR(availableCredit)} <span className="text-xs font-normal text-muted">available</span>
            </p>
            <p className="mt-1 text-[11px] text-muted">
              Limit {formatINR(profile.creditLimit)} • Used {formatINR(profile.creditUsed)}
              {profile.creditDueDate && ` • Due ${formatDate(profile.creditDueDate)}`}
            </p>
            {profile.overdue && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-danger">
                <AlertTriangle size={13} aria-hidden /> Overdue — credit orders blocked until dues clear
              </p>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-line-soft bg-charcoal p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Payment terms</p>
            <p className="mt-1.5 font-display text-xl font-extrabold">Advance payment</p>
            <p className="mt-1 text-[11px] text-muted">
              Credit is enabled only by administrator approval.
            </p>
          </div>
        )}
      </div>

      {/* Outstanding visibility */}
      {profile.creditEnabled && profile.showOutstanding && profile.creditUsed > 0 && (
        <p className="rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-xs font-semibold text-warning">
          Outstanding balance: {formatINR(profile.creditUsed)}
          {profile.creditDueDate && ` — due by ${formatDate(profile.creditDueDate)}`}. Payment
          links can be requested from your account manager.
        </p>
      )}

      {/* Quick actions */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Button href="/category/wholesale" className="w-full">Order Cartons</Button>
        <Button variant="secondary" href="/quote" className="w-full">Request Quotation</Button>
        <Button variant="secondary" href="/api/exports/price-list" className="w-full">
          <FileDown size={15} aria-hidden /> Price List (CSV)
        </Button>
        <Button variant="outline" href="/account/orders" className="w-full">Order History</Button>
      </section>

      {/* Quotes */}
      <section className="rounded-2xl border border-line-soft bg-charcoal p-5">
        <h2 className="mb-3 font-display text-lg font-bold">My Quotations</h2>
        {quotes.length === 0 ? (
          <p className="text-sm text-muted">
            No quotations yet — build an <Link href="/enquiry" className="text-ember hover:underline">enquiry basket</Link> and request one.
          </p>
        ) : (
          <ul className="divide-y divide-line-soft text-sm">
            {quotes.map((q) => (
              <li key={q.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <span className="font-mono font-bold text-gold">{q.quoteNumber}</span>
                <span className="text-xs text-muted">{q.items.length} item(s) • {formatDate(q.createdAt)}</span>
                <Badge kind="neutral">{q.status}</Badge>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Account manager */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line-soft bg-charcoal p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-muted">Your account manager</p>
          <p className="mt-1 font-display text-lg font-extrabold">{profile.accountManager}</p>
          <p className="text-xs text-muted">Transport preference on file: {profile.preferredTransport}</p>
        </div>
        <Button variant="whatsapp" href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "910000000000"}`} external>
          <Phone size={15} aria-hidden /> Contact on WhatsApp
        </Button>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line-soft bg-charcoal p-5">
      <p className="text-xs font-bold uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-1.5 font-display text-xl font-extrabold">{value}</p>
    </div>
  );
}
