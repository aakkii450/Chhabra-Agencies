import { getDb } from "@/lib/server/store";
import { formatINR, formatDateTime } from "@/lib/utils";
import { OrderStatusSelect } from "@/components/admin/controls";
import { EmptyState } from "@/components/ui/misc";

export const dynamic = "force-dynamic";

export default function AdminOrders() {
  const orders = [...getDb().orders.values()].sort((a, b) =>
    b.placedAt.localeCompare(a.placedAt),
  );

  if (orders.length === 0) {
    return <EmptyState title="No orders yet" detail="Orders placed on the storefront appear here." />;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-line-soft">
      <table className="w-full min-w-[900px] text-sm">
        <thead className="bg-charcoal text-left text-xs uppercase tracking-wide text-muted">
          <tr>
            <th className="px-4 py-3">Order</th>
            <th className="px-4 py-3">Customer</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">Items</th>
            <th className="px-4 py-3">Total</th>
            <th className="px-4 py-3">Payment</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line-soft">
          {orders.map((o) => (
            <tr key={o.id} className="align-top odd:bg-night-soft">
              <td className="px-4 py-3">
                <p className="font-mono font-bold text-gold">{o.orderNumber}</p>
                <p className="text-xs text-muted">{formatDateTime(o.placedAt)}</p>
                <a
                  href={`/api/invoice?order=${encodeURIComponent(o.orderNumber)}`}
                  target="_blank"
                  className="text-xs text-ember hover:underline"
                >
                  Invoice
                </a>
              </td>
              <td className="px-4 py-3">
                <p className="font-semibold">{o.customerName}</p>
                <p className="text-xs text-muted">
                  {o.customerPhone} • {o.customerType}
                </p>
                {o.address && (
                  <p className="text-xs text-faint">
                    {o.address.district}, {o.address.stateName}
                  </p>
                )}
              </td>
              <td className="px-4 py-3 capitalize">
                {o.orderType}
                {o.pickupSlot && <p className="text-xs text-muted">{o.pickupSlot}</p>}
              </td>
              <td className="px-4 py-3 text-xs text-cream-dim">
                {o.items.map((i) => (
                  <p key={`${i.productId}-${i.packKey}`}>
                    {i.name} × {i.quantity}
                  </p>
                ))}
              </td>
              <td className="px-4 py-3 font-display font-extrabold">{formatINR(o.grandTotal)}</td>
              <td className="px-4 py-3">
                <span
                  className={
                    o.paymentStatus === "paid"
                      ? "text-xs font-bold text-success"
                      : "text-xs font-bold text-warning"
                  }
                >
                  {o.paymentStatus}
                </span>
                <p className="text-xs text-muted">{o.paymentMethod.replace(/-/g, " ")}</p>
              </td>
              <td className="px-4 py-3">
                <OrderStatusSelect orderId={o.id} current={o.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
