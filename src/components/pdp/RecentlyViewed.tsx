"use client";

import { useEffect } from "react";
import { PRODUCTS } from "@/lib/data/products";
import { useStore } from "@/store/StoreProvider";
import { ProductRow } from "@/components/product/ProductRow";
import { SectionHeading } from "@/components/ui/misc";

/** Records the current product view and renders the visitor's recent items. */
export function RecentlyViewed({ currentProductId }: { currentProductId: string }) {
  const { recentlyViewed, recordView, hydrated } = useStore();

  useEffect(() => {
    recordView(currentProductId);
  }, [currentProductId, recordView]);

  if (!hydrated) return null;
  const items = recentlyViewed
    .filter((id) => id !== currentProductId)
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 8);

  if (items.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <SectionHeading title="Recently Viewed" />
      <ProductRow products={items} />
    </section>
  );
}
