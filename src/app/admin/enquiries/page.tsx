import { getDb } from "@/lib/server/store";
import { getProductById } from "@/lib/data/products";
import { formatDateTime } from "@/lib/utils";
import { Badge, Rating } from "@/components/ui/misc";
import { ReviewModeration } from "@/components/admin/controls";

export const dynamic = "force-dynamic";

export default function AdminEnquiries() {
  const db = getDb();
  const enquiries = [...db.enquiries.values()].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
  const pendingReviews = [...db.reviews.values()].filter((r) => r.status === "pending");

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section>
        <h2 className="mb-3 font-display text-lg font-bold">Customer Enquiries ({enquiries.length})</h2>
        <div className="space-y-3">
          {enquiries.length === 0 && (
            <p className="rounded-2xl border border-line-soft bg-charcoal p-4 text-sm text-muted">
              No enquiries yet.
            </p>
          )}
          {enquiries.map((e) => (
            <article key={e.id} className="rounded-2xl border border-line-soft bg-charcoal p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold">{e.name}</p>
                <Badge kind={e.status === "open" ? "popular" : "neutral"}>{e.kind}</Badge>
              </div>
              <p className="mt-1 text-xs text-muted">
                {e.phone && `${e.phone} • `}
                {e.email && `${e.email} • `}
                {formatDateTime(e.createdAt)}
              </p>
              <p className="mt-2 text-sm text-cream-dim">{e.message}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 font-display text-lg font-bold">
          Reviews Awaiting Moderation ({pendingReviews.length})
        </h2>
        <div className="space-y-3">
          {pendingReviews.length === 0 && (
            <p className="rounded-2xl border border-line-soft bg-charcoal p-4 text-sm text-muted">
              No pending reviews — submitted reviews land here before publishing.
            </p>
          )}
          {pendingReviews.map((r) => {
            const product = getProductById(r.productId);
            return (
              <article key={r.id} className="rounded-2xl border border-line-soft bg-charcoal p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold">{product?.name ?? r.productId}</p>
                  <Rating value={r.rating} />
                </div>
                <p className="mt-1.5 text-sm font-semibold">{r.title}</p>
                <p className="mt-1 text-sm text-cream-dim">{r.body}</p>
                <p className="mt-1.5 text-xs text-muted">
                  {r.authorLabel} • {formatDateTime(r.createdAt)}
                </p>
                <div className="mt-3 border-t border-line-soft pt-3">
                  <ReviewModeration reviewId={r.id} />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
