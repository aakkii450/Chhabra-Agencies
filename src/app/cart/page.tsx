"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Trash2 } from "lucide-react";
import { useMemo } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState, QuantityStepper } from "@/components/ui/misc";
import { getProductById } from "@/lib/data/products";
import { findPack } from "@/lib/pricing";
import { summarise } from "@/lib/serviceability";
import { cartAssistance } from "@/lib/whatsapp";
import { useStore } from "@/store/StoreProvider";
import { formatINR } from "@/lib/utils";
import { BUSINESS } from "@/lib/constants";

export default function CartPage() {
  const { cart, updateCartLine, removeCartLine, clearCart, location, hydrated, addToEnquiry, notify } =
    useStore();

  const lines = useMemo(
    () =>
      cart
        .map((line) => {
          const product = getProductById(line.productId);
          if (!product) return null;
          const pack = findPack(product, line.packKey);
          const unit = product.retailPrice * pack.units * (1 - (pack.discountPct ?? 0) / 100);
          return { line, product, pack, unit: Math.round(unit), total: Math.round(unit * line.quantity) };
        })
        .filter((l): l is NonNullable<typeof l> => Boolean(l)),
    [cart],
  );

  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const gstEstimate = Math.round(subtotal * (BUSINESS.gstRate / 100));
  const service = summarise(location);
  const belowMin = service.minOrder > 0 && subtotal < service.minOrder;

  if (!hydrated) {
    return <div className="mx-auto max-w-5xl px-4 py-10"><div className="skeleton h-40 rounded-2xl" /></div>;
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="mb-8 font-display text-3xl font-extrabold">Your Cart</h1>
        <EmptyState
          title="Your cart is empty"
          detail="Browse the range and add items — or build an enquiry basket for wholesale quantities."
          action={{ label: "Shop fireworks", href: "/products" }}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-extrabold">Your Cart</h1>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Remove all items from the cart?")) clearCart();
          }}
          className="text-xs font-semibold text-muted hover:text-flame"
        >
          Clear cart
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        {/* Lines */}
        <ul className="space-y-3">
          {lines.map(({ line, product, pack, unit, total }) => (
            <li
              key={`${line.productId}-${line.packKey}`}
              className="flex gap-4 rounded-2xl border border-line-soft bg-charcoal p-4"
            >
              <Link href={`/product/${product.slug}`} className="shrink-0">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  width={88}
                  height={88}
                  className="h-22 w-22 rounded-xl border border-line object-cover"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/product/${product.slug}`}
                      className="line-clamp-1 text-sm font-bold hover:text-ember"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">
                      {pack.label} • SKU {product.sku}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${product.name}`}
                    onClick={() => removeCartLine(line.productId, line.packKey)}
                    className="rounded-full p-1.5 text-muted hover:bg-ash hover:text-flame"
                  >
                    <Trash2 size={15} aria-hidden />
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <QuantityStepper
                    value={line.quantity}
                    onChange={(v) => updateCartLine(line.productId, line.packKey, v)}
                    min={1}
                  />
                  <div className="text-right">
                    <p className="text-xs text-muted">{formatINR(unit)} each</p>
                    <p className="font-display text-base font-extrabold">{formatINR(total)}</p>
                  </div>
                </div>
                {product.stock < line.quantity * pack.units && (
                  <p className="mt-2 text-xs font-semibold text-warning">
                    Only {product.stock} unit(s) in stock — quantity will be verified at checkout.
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="h-fit space-y-4 rounded-2xl border border-line-soft bg-charcoal p-5 lg:sticky lg:top-40">
          <h2 className="font-display text-lg font-bold">Order Summary</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal ({lines.length} items)</dt>
              <dd className="font-semibold">{formatINR(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">GST estimate ({BUSINESS.gstRate}%)</dt>
              <dd className="font-semibold">{formatINR(gstEstimate)}</dd>
            </div>
            <div className="flex justify-between border-t border-line-soft pt-2 text-base">
              <dt className="font-bold">Estimated total</dt>
              <dd className="font-display font-extrabold text-gold">
                {formatINR(subtotal + gstEstimate)}
              </dd>
            </div>
          </dl>
          <p className="text-[11px] leading-relaxed text-faint">
            Final prices, GST split and any wholesale slab discounts are verified on our server at
            checkout. Coupons are applied there too.
          </p>

          <div className="rounded-xl border border-line-soft bg-night/60 px-4 py-3 text-xs leading-relaxed text-muted">
            <p className="font-semibold text-cream-dim">{service.headline}</p>
            {belowMin && (
              <p className="mt-1 font-semibold text-warning">
                Minimum order for your selection is {formatINR(service.minOrder)}.
              </p>
            )}
          </div>

          {service.checkoutEnabled ? (
            <Button size="lg" className="w-full" href="/checkout">
              Proceed to Checkout
            </Button>
          ) : (
            <Button
              size="lg"
              className="w-full"
              onClick={() => {
                lines.forEach(({ line }) =>
                  addToEnquiry(line.productId, line.packKey, line.quantity),
                );
                notify("Cart copied to enquiry basket");
              }}
              href="/quote"
            >
              Request Quotation Instead
            </Button>
          )}
          <Button variant="whatsapp" className="w-full" href={cartAssistance(lines.length, location)} external>
            <MessageCircle size={15} aria-hidden /> Need help? WhatsApp us
          </Button>
          <Link href="/products" className="block text-center text-xs font-semibold text-ember hover:underline">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
