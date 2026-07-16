import { Suspense } from "react";
import { FilterSidebar, SortSelect } from "@/components/catalog/Filters";
import { ProductGrid } from "@/components/product/ProductRow";
import { EmptyState } from "@/components/ui/misc";
import type { Product, Subcategory } from "@/lib/types";

/** Shared listing layout for /products, categories, collections and search. */
export function CatalogView({
  title,
  description,
  products,
  subcategories,
  emptyHint,
}: {
  title: string;
  description?: string;
  products: Product[];
  subcategories?: Subcategory[];
  emptyHint?: string;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <header className="mb-7 max-w-3xl">
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{title}</h1>
        {description && (
          <p className="mt-2.5 text-sm leading-relaxed text-muted">{description}</p>
        )}
      </header>

      <div className="flex gap-8">
        <Suspense>
          <FilterSidebar subcategories={subcategories} />
        </Suspense>

        <div className="min-w-0 flex-1">
          <div className="mb-5 flex items-center justify-between gap-3">
            <p className="text-xs text-muted" aria-live="polite">
              {products.length} product{products.length === 1 ? "" : "s"}
            </p>
            <Suspense>
              <SortSelect />
            </Suspense>
          </div>

          {products.length === 0 ? (
            <EmptyState
              title="No products match these filters"
              detail={
                emptyHint ??
                "Try removing a filter or two, or browse the full range — new stock arrives through the season."
              }
              action={{ label: "View all products", href: "/products" }}
            />
          ) : (
            <ProductGrid products={products} />
          )}
        </div>
      </div>
    </div>
  );
}
