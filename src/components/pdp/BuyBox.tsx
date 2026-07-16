"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, MessageCircle, Store, Truck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge, PriceBlock, QuantityStepper, Rating, StockPill } from "@/components/ui/misc";
import { brandName } from "@/lib/data/brands";
import { productAvailableAt, summarise } from "@/lib/serviceability";
import { productEnquiry } from "@/lib/whatsapp";
import { useStore } from "@/store/StoreProvider";
import type { PackKey, Product } from "@/lib/types";
import { formatINR } from "@/lib/utils";

/**
 * PDP purchase panel. `wholesaleUnitPrice` is provided (server-computed) only
 * when the signed-in user has an APPROVED wholesale account.
 */
export function BuyBox({
  product,
  wholesaleUnitPrice,
}: {
  product: Product;
  wholesaleUnitPrice: number | null;
}) {
  const router = useRouter();
  const { addToCart, addToEnquiry, notify, location, openLocationModal, hydrated } = useStore();
  const [packKey, setPackKey] = useState<PackKey>(product.packSizes[0].key);
  const [qty, setQty] = useState(product.moqRetail);

  const pack = product.packSizes.find((p) => p.key === packKey) ?? product.packSizes[0];
  const minQty = pack.key === "unit" ? product.moqRetail : 1;

  const effectiveUnit = wholesaleUnitPrice ?? product.retailPrice;
  const packPrice = useMemo(() => {
    const gross = effectiveUnit * pack.units;
    return Math.round(gross * (1 - (pack.discountPct ?? 0) / 100));
  }, [effectiveUnit, pack]);

  const service = summarise(location);
  const availableHere = productAvailableAt(product, location);
  const outOfStock = product.stock === 0;
  const gstNote = `Prices exclusive of GST (${product.gstRate}%) • HSN ${product.hsnCode}`;

  const waHref = productEnquiry({
    name: product.name,
    sku: product.sku,
    quantity: qty,
    packLabel: pack.label,
    url: `/product/${product.slug}`,
    location,
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {product.badges.filter((b) => b !== "demo-video").map((b) => (
          <Badge key={b} kind={b} />
        ))}
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-faint">
          {brandName(product.brandSlug)} • SKU {product.sku}
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
          {product.name}
        </h1>
        <div className="mt-2">
          <Rating value={product.rating} count={product.reviewCount} />
        </div>
      </div>

      <p className="text-sm leading-relaxed text-muted">{product.shortDescription}</p>

      <div className="rounded-2xl border border-line-soft bg-charcoal p-4">
        {wholesaleUnitPrice !== null ? (
          <>
            <p className="text-[11px] font-bold uppercase tracking-wide text-gold">
              Your wholesale price
            </p>
            <PriceBlock mrp={product.mrp} price={wholesaleUnitPrice} size="lg" suffix={`per ${product.unitLabel}`} />
            <p className="mt-1 text-xs text-muted">
              Retail reference: {formatINR(product.retailPrice)} • MRP {formatINR(product.mrp)}
            </p>
          </>
        ) : (
          <>
            <PriceBlock
              mrp={product.mrp}
              price={product.retailPrice}
              size="lg"
              suffix={`per ${product.unitLabel}`}
            />
            <p className="mt-1.5 text-xs font-semibold text-gold">
              {product.wholesaleOnly
                ? "Wholesale-only item — login with an approved wholesale account for pricing."
                : "Approved wholesale buyers see lower slab prices after login."}{" "}
              <a href="/login" className="underline underline-offset-2 hover:text-ember">
                Login for wholesale price
              </a>
            </p>
          </>
        )}
        <p className="mt-2 text-[11px] text-faint">{gstNote}</p>
      </div>

      {/* Pack + quantity */}
      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
          Pack size
        </legend>
        <div className="flex flex-wrap gap-2">
          {product.packSizes.map((p) => (
            <button
              key={p.key}
              type="button"
              aria-pressed={p.key === packKey}
              onClick={() => {
                setPackKey(p.key);
                setQty(p.key === "unit" ? product.moqRetail : 1);
              }}
              className={
                p.key === packKey
                  ? "rounded-full border border-ember bg-ember/15 px-4 py-2 text-xs font-bold text-ember"
                  : "rounded-full border border-line px-4 py-2 text-xs font-semibold text-cream-dim hover:border-muted"
              }
            >
              {p.label}
              {p.discountPct ? ` • −${p.discountPct}%` : ""}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-4">
        <QuantityStepper value={qty} onChange={setQty} min={minQty} label="Order quantity" />
        <div className="text-sm">
          <span className="text-muted">Total: </span>
          <span className="font-display text-lg font-extrabold text-cream">
            {formatINR(packPrice * qty)}
          </span>
        </div>
        <StockPill stock={product.stock} low={product.lowStockThreshold} />
      </div>
      <p className="text-[11px] text-faint">
        MOQ: {product.moqRetail} {product.unitLabel}(s) retail • {product.moqWholesale} wholesale •{" "}
        {product.technical.packQuantity}/box • {product.technical.cartonQuantity}/carton
      </p>

      {/* Location availability */}
      <div className="rounded-2xl border border-line-soft bg-charcoal p-4 text-sm">
        {hydrated && location ? (
          <>
            <p className="flex items-start gap-2 font-semibold">
              <MapPin size={15} className="mt-0.5 shrink-0 text-ember" aria-hidden />
              {location.district}, {location.stateName} ({location.pin})
              <button
                type="button"
                onClick={openLocationModal}
                className="ml-auto text-xs font-semibold text-ember hover:underline"
              >
                Change
              </button>
            </p>
            {availableHere ? (
              <ul className="mt-2.5 space-y-1.5 pl-6 text-xs text-muted">
                <li className="flex items-center gap-2">
                  <Store size={13} className="text-success" aria-hidden />
                  {service.pickupAvailable
                    ? "Pickup available from Gadarpur godown"
                    : "Pickup not available"}
                </li>
                <li className="flex items-center gap-2">
                  <Truck size={13} className={service.transportAvailable ? "text-success" : "text-danger"} aria-hidden />
                  {service.dispatchEstimate}
                </li>
                <li>{service.freightNote}</li>
                {service.minOrder > 0 && (
                  <li>Minimum order for your buyer type: {formatINR(service.minOrder)}</li>
                )}
              </ul>
            ) : (
              <p className="mt-2 pl-6 text-xs text-warning">
                This product is not currently listed for sale in {location.stateName}. Send an
                enquiry and our team will confirm what is possible for your area.
              </p>
            )}
          </>
        ) : (
          <button
            type="button"
            onClick={openLocationModal}
            className="flex items-center gap-2 text-sm font-semibold text-ember hover:underline"
          >
            <MapPin size={15} aria-hidden /> Select your location to check availability
          </button>
        )}
      </div>

      {/* Actions */}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {!product.wholesaleOnly && service.checkoutEnabled && availableHere && (
          <>
            <Button
              size="lg"
              disabled={outOfStock}
              onClick={() => {
                addToCart(product.id, pack.key, qty);
                notify("Added to cart");
              }}
            >
              {outOfStock ? "Out of stock" : "Add to Cart"}
            </Button>
            <Button
              size="lg"
              variant="secondary"
              disabled={outOfStock}
              onClick={() => {
                addToCart(product.id, pack.key, qty);
                router.push("/cart");
              }}
            >
              Buy Now
            </Button>
          </>
        )}
        <Button
          size="lg"
          variant={product.wholesaleOnly || !service.checkoutEnabled ? "primary" : "outline"}
          onClick={() => {
            addToEnquiry(product.id, pack.key, qty);
            notify("Added to enquiry basket");
          }}
        >
          Add to Enquiry
        </Button>
        <Button size="lg" variant="outline" href={`/quote?product=${product.slug}&qty=${qty}`}>
          Request Bulk Quotation
        </Button>
        <Button size="lg" variant="whatsapp" href={waHref} external className="sm:col-span-2">
          <MessageCircle size={17} aria-hidden /> WhatsApp Assistance
        </Button>
      </div>

      {!service.checkoutEnabled && (
        <p className="rounded-xl border border-warning/40 bg-warning/10 px-4 py-2.5 text-xs leading-relaxed text-warning">
          Online checkout isn&apos;t enabled for your selected location / buyer type. Use the
          enquiry or quotation flow — our team confirms serviceability, pricing and freight before
          any commitment.
        </p>
      )}
    </div>
  );
}
