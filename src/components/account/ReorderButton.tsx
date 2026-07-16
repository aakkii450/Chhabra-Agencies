"use client";

import { RotateCcw } from "lucide-react";
import { useStore } from "@/store/StoreProvider";
import type { OrderItem } from "@/lib/types";

export function ReorderButton({ items }: { items: Pick<OrderItem, "productId" | "packKey" | "quantity">[] }) {
  const { addToCart, notify } = useStore();
  return (
    <button
      type="button"
      onClick={() => {
        items.forEach((i) => addToCart(i.productId, i.packKey, i.quantity));
        notify("Order items added to cart");
      }}
      className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-cream-dim hover:border-ember hover:text-ember"
    >
      <RotateCcw size={13} aria-hidden /> Reorder
    </button>
  );
}
