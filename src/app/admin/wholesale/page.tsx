import { getDb } from "@/lib/server/store";
import { formatINR, formatDate } from "@/lib/utils";
import { Badge, EmptyState } from "@/components/ui/misc";
import { WholesaleActions } from "@/components/admin/controls";

export const dynamic = "force-dynamic";

export default function AdminWholesale() {
  const profiles = [...getDb().wholesaleProfiles.values()].sort((a, b) =>
    a.status === "pending" ? -1 : b.status === "pending" ? 1 : 0,
  );

  if (profiles.length === 0) {
    return <EmptyState title="No wholesale applications" detail="Applications from /wholesale/register appear here for approval." />;
  }

  return (
    <div className="space-y-4">
      <p className="rounded-2xl border border-line-soft bg-charcoal px-4 py-3 text-xs leading-relaxed text-muted">
        Approve or reject applicants, assign price tiers, enable credit (with limits) and block
        overdue accounts. Credit is never automatic — the default for every approved buyer is
        advance payment. Customer statements export from the Exports tab.
      </p>
      {profiles.map((p) => (
        <article key={p.userId} className="rounded-2xl border border-line-soft bg-charcoal p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-display text-lg font-extrabold">{p.businessName}</p>
              <p className="text-xs text-muted">
                {p.contactPerson} • {p.mobile} • {p.email}
              </p>
              <p className="mt-1 text-xs text-muted">
                GSTIN {p.gstin} • {p.district}, {p.stateCode} {p.pin} • {p.customerType} • Applied{" "}
                {formatDate(p.appliedAt)}
              </p>
              <p className="mt-1 text-xs text-faint">
                Volume: {p.expectedVolume} • Category: {p.businessCategory} • Doc:{" "}
                {p.documentName ?? "—"} • Transport: {p.preferredTransport}
              </p>
            </div>
            <Badge
              kind={
                p.status === "approved"
                  ? "new"
                  : p.status === "pending"
                    ? "popular"
                    : p.status === "blocked"
                      ? "clearance"
                      : "neutral"
              }
            >
              {p.status}
            </Badge>
          </div>

          {p.status === "approved" && (
            <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-line-soft pt-3 text-xs sm:grid-cols-4">
              <div>
                <dt className="text-muted">Tier</dt>
                <dd className="font-bold capitalize">{p.tier} (−{p.tierDiscountPct + p.customerDiscountPct}%)</dd>
              </div>
              <div>
                <dt className="text-muted">Credit</dt>
                <dd className="font-bold">{p.creditEnabled ? formatINR(p.creditLimit) : "Disabled (advance only)"}</dd>
              </div>
              <div>
                <dt className="text-muted">Used / outstanding</dt>
                <dd className="font-bold">{formatINR(p.creditUsed)}</dd>
              </div>
              <div>
                <dt className="text-muted">Overdue</dt>
                <dd className={p.overdue ? "font-bold text-danger" : "font-bold text-success"}>
                  {p.overdue ? "Yes — credit blocked" : "No"}
                </dd>
              </div>
            </dl>
          )}
          {p.internalNotes && (
            <p className="mt-2 rounded-lg bg-night/60 px-3 py-2 text-xs text-muted">
              Internal note: {p.internalNotes}
            </p>
          )}

          <div className="mt-4 border-t border-line-soft pt-4">
            <WholesaleActions
              userId={p.userId}
              status={p.status}
              tier={p.tier}
              creditEnabled={p.creditEnabled}
              creditLimit={p.creditLimit}
            />
          </div>
        </article>
      ))}
    </div>
  );
}
