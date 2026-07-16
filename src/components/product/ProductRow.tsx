import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/product/ProductCard";

/** Horizontally scrollable product carousel (snap scrolling, keyboard friendly). */
export function ProductRow({ products }: { products: Product[] }) {
  return (
    <div
      className="scrollbar-slim -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3"
      role="list"
    >
      {products.map((p) => (
        <div key={p.id} role="listitem" className="w-60 shrink-0 snap-start sm:w-64">
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4" role="list">
      {products.map((p) => (
        <div key={p.id} role="listitem">
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  );
}
