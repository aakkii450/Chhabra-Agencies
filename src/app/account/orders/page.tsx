import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { listOrdersForUser } from "@/lib/server/store";
import { formatINR, formatDateTime } from "@/lib/utils";
import { Badge, EmptyState } from "@/components/ui/misc";
import { ReorderButton } from "@/components/account/ReorderButton";

export default async function OrdersPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const orders = listOrdersForUser(user.id);

  if (orders.length === 0) {
    return (
      <EmptyState
        title="No orders yet"
        detail="Orders you place appear here with live status, invoices and one-click reorder."
        action={{ label: "Browse products", href: "/products" }}
      />
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <article key={order.id} className="rounded-2xl border border-line-soft bg-charcoal p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-sm font-bold text-gold">{order.orderNumber}</p>
              <p className="mt-0.5 text-xs text-muted">
                Placed {formatDateTime(order.placedAt)} • {order.orderType} •{" "}
                {order.paymentMethod.replace(/-/g, " ")}
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <Badge kind={order.status === "completed" || order.status === "delivered" ? "new" : "neutral"}>
                {order.status.replace(/-/g, " ")}
              </Badge>
              <span className="font-display text-lg font-extrabold">{formatINR(order.grandTotal)}</span>
            </div>
          </div>

          <ul className="mt-3 space-y-1 border-t border-line-soft pt-3 text-sm text-cream-dim">
            {order.items.map((item) => (
              <li key={`${item.productId}-${item.packKey}`} className="flex justify-between gap-4">
                <span className="min-w-0 truncate">
                  {item.name} <span className="text-faint">× {item.quantity} ({item.packLabel})</span>
                </span>
                <span className="shrink-0 text-muted">{formatINR(item.lineTotal)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <ReorderButton items={order.items.map((i) => ({ productId: i.productId, packKey: i.packKey, quantity: i.quantity }))} />
            <a
              href={`/api/invoice?order=${encodeURIComponent(order.orderNumber)}`}
              target="_blank"
              className="rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-cream-dim hover:border-gold hover:text-gold"
            >
              Download invoice
            </a>
            <Link
              href={`/track-order?order=${order.orderNumber}`}
              className="rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-cream-dim hover:border-ember hover:text-ember"
            >
              Track
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
