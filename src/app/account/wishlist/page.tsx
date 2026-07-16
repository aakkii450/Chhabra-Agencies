"use client";

import { PRODUCTS } from "@/lib/data/products";
import { useStore } from "@/store/StoreProvider";
import { ProductGrid } from "@/components/product/ProductRow";
import { EmptyState } from "@/components/ui/misc";

export default function WishlistPage() {
  const { wishlist, hydrated } = useStore();

  if (!hydrated) return <div className="skeleton h-64 rounded-2xl" />;

  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));

  if (items.length === 0) {
    return (
      <EmptyState
        title="Your wishlist is empty"
        detail="Tap the heart on any product to save it here for the season."
        action={{ label: "Discover products", href: "/products" }}
      />
    );
  }

  return <ProductGrid products={items} />;
}
