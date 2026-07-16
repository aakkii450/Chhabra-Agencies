"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge, PriceBlock, QuantityStepper, Rating, StockPill } from "@/components/ui/misc";
import { getProduct } from "@/lib/data/products";
import { brandName } from "@/lib/data/brands";
import { productEnquiry } from "@/lib/whatsapp";
import { useStore } from "@/store/StoreProvider";
import type { PackKey } from "@/lib/types";

export function QuickView() {
  const { quickViewSlug, setQuickViewSlug, addToCart, addToEnquiry, notify, location } = useStore();
  const product = quickViewSlug ? getProduct(quickViewSlug) : undefined;
  const [packKey, setPackKey] = useState<PackKey>("unit");
  const [qty, setQty] = useState(1);

  if (!product) return null;
  const pack = product.packSizes.find((p) => p.key === packKey) ?? product.packSizes[0];
  const minQty = packKey === "unit" ? product.moqRetail : 1;

  return (
    <Modal open onClose={() => setQuickViewSlug(null)} title="Quick view" size="xl">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-line">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {product.badges.filter((b) => b !== "demo-video").map((b) => (
              <Badge key={b} kind={b} />
            ))}
          </div>
          <p className="text-xs font-semibold uppercase tracking-wide text-faint">
            {brandName(product.brandSlug)} • SKU {product.sku}
          </p>
          <h3 className="font-display text-2xl font-extrabold">{product.name}</h3>
          <Rating value={product.rating} count={product.reviewCount} />
          <p className="text-sm leading-relaxed text-muted">{product.shortDescription}</p>
          <PriceBlock
            mrp={product.mrp}
            price={product.retailPrice}
            size="lg"
            suffix={`per ${product.unitLabel}`}
            wholesaleHint="Login for wholesale price"
          />
          <StockPill stock={product.stock} low={product.lowStockThreshold} />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <label htmlFor="qv-pack" className="sr-only">
              Pack size
            </label>
            <select
              id="qv-pack"
              value={packKey}
              onChange={(e) => {
                setPackKey(e.target.value as PackKey);
                setQty(1);
              }}
              className="rounded-full border border-line bg-charcoal px-4 py-2 text-sm"
            >
              {product.packSizes.map((p) => (
                <option key={p.key} value={p.key}>
                  {p.label}
                </option>
              ))}
            </select>
            <QuantityStepper value={qty} onChange={setQty} min={minQty} />
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {!product.wholesaleOnly && (
              <Button
                disabled={product.stock === 0}
                onClick={() => {
                  addToCart(product.id, pack.key, Math.max(qty, minQty));
                  notify("Added to cart");
                  setQuickViewSlug(null);
                }}
              >
                Add to Cart
              </Button>
            )}
            <Button
              variant="outline"
              onClick={() => {
                addToEnquiry(product.id, pack.key, qty);
                notify("Added to enquiry basket");
                setQuickViewSlug(null);
              }}
            >
              Add to Enquiry
            </Button>
            <Button
              variant="whatsapp"
              href={productEnquiry({
                name: product.name,
                sku: product.sku,
                quantity: qty,
                packLabel: pack.label,
                url: `/product/${product.slug}`,
                location,
              })}
              external
            >
              WhatsApp
            </Button>
          </div>

          <Link
            href={`/product/${product.slug}`}
            onClick={() => setQuickViewSlug(null)}
            className="inline-block pt-1 text-sm font-semibold text-ember hover:underline"
          >
            View full details →
          </Link>
        </div>
      </div>
    </Modal>
  );
}
