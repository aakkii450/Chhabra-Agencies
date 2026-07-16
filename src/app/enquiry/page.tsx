"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useMemo } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState, QuantityStepper } from "@/components/ui/misc";
import { getProductById } from "@/lib/data/products";
import { findPack } from "@/lib/pricing";
import { useStore } from "@/store/StoreProvider";
import { priceListRequest } from "@/lib/whatsapp";

/**
 * Enquiry basket: a price-free list of products the visitor wants quoted —
 * the wholesale counterpart to the retail cart.
 */
export default function EnquiryBasketPage() {
  const { enquiry, addToEnquiry, removeEnquiryLine, clearEnquiry, hydrated, location } = useStore();

  const lines = useMemo(
    () =>
      enquiry
        .map((line) => {
          const product = getProductById(line.productId);
          if (!product) return null;
          return { line, product, pack: findPack(product, line.packKey) };
        })
        .filter((l): l is NonNullable<typeof l> => Boolean(l)),
    [enquiry],
  );

  if (!hydrated) {
    return <div className="mx-auto max-w-5xl px-4 py-10"><div className="skeleton h-40 rounded-2xl" /></div>;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-extrabold">Enquiry Basket</h1>
        {lines.length > 0 && (
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Clear the enquiry basket?")) clearEnquiry();
            }}
            className="text-xs font-semibold text-muted hover:text-flame"
          >
            Clear basket
          </button>
        )}
      </div>
      <p className="mb-8 max-w-2xl text-sm text-muted">
        Collect the products and quantities you need, then send them as one quotation request —
        ideal for wholesale cartons, event packages and anything outside online checkout.
      </p>

      {lines.length === 0 ? (
        <EmptyState
          title="Your enquiry basket is empty"
          detail="Use “Add to Enquiry” on any product — especially wholesale cartons and bulk deals — then request one consolidated quotation."
          action={{ label: "Browse wholesale range", href: "/category/wholesale" }}
        />
      ) : (
        <>
          <ul className="space-y-3">
            {lines.map(({ line, product, pack }) => (
              <li
                key={`${line.productId}-${line.packKey}`}
                className="flex items-center gap-4 rounded-2xl border border-line-soft bg-charcoal p-4"
              >
                <Link href={`/product/${product.slug}`} className="shrink-0">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    width={72}
                    height={72}
                    className="h-18 w-18 rounded-xl border border-line object-cover"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/product/${product.slug}`} className="line-clamp-1 text-sm font-bold hover:text-ember">
                    {product.name}
                  </Link>
                  <p className="text-xs text-muted">
                    {pack.label} • SKU {product.sku}
                    {product.wholesaleOnly && " • Wholesale only"}
                  </p>
                </div>
                <QuantityStepper
                  value={line.quantity}
                  onChange={(v) =>
                    v <= 0
                      ? removeEnquiryLine(line.productId, line.packKey)
                      : addToEnquiry(line.productId, line.packKey, v - line.quantity)
                  }
                  min={1}
                />
                <button
                  type="button"
                  aria-label={`Remove ${product.name}`}
                  onClick={() => removeEnquiryLine(line.productId, line.packKey)}
                  className="rounded-full p-2 text-muted hover:bg-ash hover:text-flame"
                >
                  <Trash2 size={16} aria-hidden />
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" href="/quote">
              Request Quotation for {lines.length} item{lines.length > 1 ? "s" : ""}
            </Button>
            <Button size="lg" variant="whatsapp" href={priceListRequest(location)} external>
              Ask for Price List on WhatsApp
            </Button>
            <Button size="lg" variant="secondary" href="/products">
              Add more products
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
