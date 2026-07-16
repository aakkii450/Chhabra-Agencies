"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ListPlus, MessageCircle, PlayCircle, ShoppingCart } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { brandName } from "@/lib/data/brands";
import { getCategory } from "@/lib/data/categories";
import { productEnquiry } from "@/lib/whatsapp";
import { useStore } from "@/store/StoreProvider";
import { cn } from "@/lib/utils";
import { Badge, PriceBlock, StockPill } from "@/components/ui/misc";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { wishlist, toggleWishlist, addToCart, addToEnquiry, setQuickViewSlug, notify, location, hydrated } =
    useStore();
  const [hovered, setHovered] = useState(false);
  const wished = hydrated && wishlist.includes(product.id);
  const category = getCategory(product.categorySlug);
  const outOfStock = product.stock === 0;
  const displayBadges = product.badges.filter((b) => b !== "demo-video").slice(0, 2);
  const hasVideo = product.badges.includes("demo-video");

  const waHref = productEnquiry({
    name: product.name,
    sku: product.sku,
    quantity: product.moqRetail,
    packLabel: product.packSizes[0]?.label ?? "unit",
    url: `/product/${product.slug}`,
    location,
  });

  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line-soft bg-charcoal shadow-card transition-colors hover:border-line"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image + overlays */}
      <div className="relative aspect-square overflow-hidden">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <Image
            src={hovered && product.hoverImage ? product.hoverImage : product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        <div className="absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          {displayBadges.map((b) => (
            <Badge key={b} kind={b} />
          ))}
        </div>

        {hasVideo && (
          <span
            className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-night/80 px-2 py-1 text-[10px] font-bold text-cream"
            title="Demo video available"
          >
            <PlayCircle size={12} className="text-ember" aria-hidden /> Demo
          </span>
        )}

        <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
          <IconBtn
            label={wished ? "Remove from wishlist" : "Add to wishlist"}
            onClick={() => {
              toggleWishlist(product.id);
              notify(wished ? "Removed from wishlist" : "Added to wishlist");
            }}
          >
            <Heart size={15} aria-hidden className={cn(wished && "fill-flame text-flame")} />
          </IconBtn>
          <IconBtn label="Quick view" onClick={() => setQuickViewSlug(product.slug)}>
            <Eye size={15} aria-hidden />
          </IconBtn>
          <IconBtn label="WhatsApp enquiry" href={waHref}>
            <MessageCircle size={15} aria-hidden className="text-[#37d06a]" />
          </IconBtn>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-1.5 p-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-faint">
          {brandName(product.brandSlug)} • {category?.name ?? product.categorySlug}
        </p>
        <h3 className="line-clamp-2 text-sm font-bold leading-snug">
          <Link href={`/product/${product.slug}`} className="hover:text-ember">
            {product.name}
          </Link>
        </h3>

        <PriceBlock
          mrp={product.mrp}
          price={product.retailPrice}
          size="md"
          wholesaleHint={
            product.wholesaleOnly
              ? "Wholesale item — login for price"
              : "Login for wholesale price"
          }
        />

        <div className="mt-auto flex items-center justify-between pt-1 text-[11px] text-muted">
          <span>
            MOQ {product.moqRetail} • {product.technical.packQuantity}/box •{" "}
            {product.technical.cartonQuantity}/ctn
          </span>
          <StockPill stock={product.stock} low={product.lowStockThreshold} />
        </div>

        {/* Actions */}
        <div className="mt-2 grid grid-cols-[1fr_auto] gap-2">
          {product.wholesaleOnly ? (
            <button
              type="button"
              onClick={() => {
                addToEnquiry(product.id, product.packSizes[0].key, 1);
                notify("Added to enquiry basket");
              }}
              className="rounded-full bg-gold/15 py-2 text-xs font-bold text-gold hover:bg-gold/25"
            >
              Add to Enquiry
            </button>
          ) : (
            <button
              type="button"
              disabled={outOfStock}
              onClick={() => {
                addToCart(product.id, product.packSizes[0].key, product.moqRetail);
                notify("Added to cart");
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ember py-2 text-xs font-bold text-night hover:bg-gold disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ShoppingCart size={13} aria-hidden />
              {outOfStock ? "Out of stock" : "Add to Cart"}
            </button>
          )}
          <button
            type="button"
            title="Add to enquiry basket"
            aria-label="Add to enquiry basket"
            onClick={() => {
              addToEnquiry(product.id, product.packSizes[0].key, 1);
              notify("Added to enquiry basket");
            }}
            className="rounded-full border border-line px-2.5 text-muted hover:border-gold hover:text-gold"
          >
            <ListPlus size={15} aria-hidden />
          </button>
        </div>
      </div>
    </article>
  );
}

function IconBtn({
  label,
  onClick,
  href,
  children,
}: {
  label: string;
  onClick?: () => void;
  href?: string;
  children: React.ReactNode;
}) {
  const cls =
    "flex h-8 w-8 items-center justify-center rounded-full border border-line bg-night/85 text-cream-dim backdrop-blur hover:border-ember hover:text-cream";
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
