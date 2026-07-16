import { getDb } from "@/lib/server/store";
import { formatDateTime } from "@/lib/utils";
import { Badge, EmptyState } from "@/components/ui/misc";

export const dynamic = "force-dynamic";

export default function AdminQuotes() {
  const quotes = [...getDb().quotations.values()].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );

  if (quotes.length === 0) {
    return <EmptyState title="No quotation requests" detail="Requests from the quote form and enquiry baskets appear here." />;
  }

  return (
    <div className="space-y-4">
      <p className="rounded-2xl border border-line-soft bg-charcoal px-4 py-3 text-xs leading-relaxed text-muted">
        Workflow: add custom prices, freight notes, validity and payment terms → share as PDF via
        email/WhatsApp → convert accepted quotations into orders. In this demo the pipeline stores
        requests; pricing/convert actions activate with the database connection.
      </p>
      {quotes.map((q) => (
        <article key={q.id} className="rounded-2xl border border-line-soft bg-charcoal p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-sm font-bold text-gold">{q.quoteNumber}</p>
              <p className="mt-0.5 font-display text-lg font-extrabold">{q.businessName}</p>
              <p className="text-xs text-muted">
                {q.contactName} • {q.phone} {q.email && `• ${q.email}`} • {q.district}, {q.stateCode}
              </p>
              <p className="text-xs text-faint">Received {formatDateTime(q.createdAt)}</p>
            </div>
            <Badge kind={q.status === "pending" ? "popular" : "neutral"}>{q.status}</Badge>
          </div>
          <ul className="mt-3 space-y-1 border-t border-line-soft pt-3 text-sm text-cream-dim">
            {q.items.map((i) => (
              <li key={`${i.productId}-${i.packKey}`}>
                {i.name} <span className="text-faint">(SKU {i.sku})</span> × {i.quantity}
              </li>
            ))}
          </ul>
          {q.message && (
            <p className="mt-3 rounded-lg bg-night/60 px-3 py-2 text-xs text-muted">“{q.message}”</p>
          )}
          <div className="mt-4 flex flex-wrap gap-2 border-t border-line-soft pt-4 text-xs">
            <a
              href={`https://wa.me/${q.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-success/50 px-3.5 py-1.5 font-bold text-success hover:bg-success/10"
            >
              Reply on WhatsApp
            </a>
            <button type="button" className="cursor-not-allowed rounded-full border border-line px-3.5 py-1.5 font-bold text-muted" title="Activates with database connection">
              Price & send PDF (demo)
            </button>
            <button type="button" className="cursor-not-allowed rounded-full border border-line px-3.5 py-1.5 font-bold text-muted" title="Activates with database connection">
              Convert to order (demo)
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
