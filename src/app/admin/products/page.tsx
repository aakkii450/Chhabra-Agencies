import Image from "next/image";
import { PRODUCTS } from "@/lib/data/products";
import { formatINR } from "@/lib/utils";
import { Badge } from "@/components/ui/misc";

export default function AdminProducts() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line-soft bg-charcoal p-4">
        <p className="text-sm text-muted">
          {PRODUCTS.length} demo products. In production, add/edit products, upload images and
          demo videos, schedule discounts and manage variants here — the database schema
          (db/schema.sql) supports all of it.
        </p>
        <div className="flex gap-2">
          {/* CSV download from an API route — plain anchor is intentional. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/api/exports/products"
            className="rounded-full bg-ember px-4 py-2 text-xs font-bold text-night hover:bg-gold"
          >
            Export CSV
          </a>
          <button
            type="button"
            title="CSV import connects to the products table in production"
            className="cursor-not-allowed rounded-full border border-line px-4 py-2 text-xs font-bold text-muted"
          >
            Import CSV (demo)
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-line-soft">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="bg-charcoal text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">MRP</th>
              <th className="px-4 py-3">Retail</th>
              <th className="px-4 py-3">Wholesale</th>
              <th className="px-4 py-3">MOQ (W)</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Badges</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-soft">
            {PRODUCTS.map((p) => (
              <tr key={p.id} className="odd:bg-night-soft">
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <Image
                      src={p.images[0]}
                      alt=""
                      width={36}
                      height={36}
                      className="h-9 w-9 rounded-lg border border-line object-cover"
                    />
                    <span className="max-w-52 truncate font-semibold">{p.name}</span>
                  </div>
                </td>
                <td className="px-4 py-2.5 font-mono text-xs">{p.sku}</td>
                <td className="px-4 py-2.5 text-xs capitalize text-muted">
                  {p.categorySlug.replace(/-/g, " ")}
                </td>
                <td className="px-4 py-2.5 text-muted">{formatINR(p.mrp)}</td>
                <td className="px-4 py-2.5">{formatINR(p.retailPrice)}</td>
                <td className="px-4 py-2.5 text-gold">{formatINR(p.wholesalePrice)}</td>
                <td className="px-4 py-2.5">{p.moqWholesale}</td>
                <td className="px-4 py-2.5">
                  <span
                    className={
                      p.stock === 0
                        ? "font-bold text-danger"
                        : p.stock <= p.lowStockThreshold
                          ? "font-bold text-warning"
                          : "text-success"
                    }
                  >
                    {p.stock}
                  </span>
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex max-w-40 flex-wrap gap-1">
                    {p.badges.filter((b) => b !== "demo-video").map((b) => (
                      <Badge key={b} kind={b} />
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
