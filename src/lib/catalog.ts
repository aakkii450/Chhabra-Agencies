/**
 * Catalogue query engine: filtering, sorting and faceting over the product
 * range. Pure functions — swap the PRODUCTS import for a database query
 * layer without touching callers.
 */

import { PRODUCTS } from "@/lib/data/products";
import { collectionFilter, getCollection } from "@/lib/data/collections";
import type { NoiseLevel, PackKey, Product } from "@/lib/types";

export type SortKey =
  | "featured"
  | "best-selling"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "discount"
  | "most-reviewed"
  | "wholesale-popularity";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "best-selling", label: "Best selling" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "discount", label: "Highest discount" },
  { value: "most-reviewed", label: "Most reviewed" },
  { value: "wholesale-popularity", label: "Wholesale popularity" },
];

export interface CatalogFilters {
  category?: string;
  subcategory?: string;
  collection?: string;
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  occasions?: string[];
  noiseLevels?: NoiseLevel[];
  minShots?: number;
  colours?: string[];
  packKeys?: PackKey[];
  inStockOnly?: boolean;
  newOnly?: boolean;
  bestSellersOnly?: boolean;
  lowNoiseOnly?: boolean;
  wholesaleOnly?: boolean;
  includeWholesaleOnly?: boolean;
  stateCode?: string;
}

function discount(p: Product): number {
  return p.mrp > 0 ? (p.mrp - p.retailPrice) / p.mrp : 0;
}

export function applyFilters(filters: CatalogFilters, source: Product[] = PRODUCTS): Product[] {
  let items = source;

  if (filters.category) items = items.filter((p) => p.categorySlug === filters.category);
  if (filters.subcategory) items = items.filter((p) => p.subcategorySlug === filters.subcategory);
  if (filters.collection) {
    const member = collectionFilter(filters.collection);
    items = items.filter(member);
  }
  if (filters.brands?.length) items = items.filter((p) => filters.brands!.includes(p.brandSlug));
  if (filters.minPrice !== undefined) items = items.filter((p) => p.retailPrice >= filters.minPrice!);
  if (filters.maxPrice !== undefined) items = items.filter((p) => p.retailPrice <= filters.maxPrice!);
  if (filters.occasions?.length) {
    items = items.filter((p) => p.effects.occasions.some((o) => filters.occasions!.includes(o)));
  }
  if (filters.noiseLevels?.length) {
    items = items.filter((p) => filters.noiseLevels!.includes(p.effects.noiseLevel));
  }
  if (filters.minShots) items = items.filter((p) => (p.effects.shotCount ?? 0) >= filters.minShots!);
  if (filters.colours?.length) {
    items = items.filter((p) =>
      p.effects.colours.some((c) => filters.colours!.includes(c)),
    );
  }
  if (filters.packKeys?.length) {
    items = items.filter((p) => p.packSizes.some((s) => filters.packKeys!.includes(s.key)));
  }
  if (filters.inStockOnly) items = items.filter((p) => p.stock > 0);
  if (filters.newOnly) items = items.filter((p) => p.badges.includes("new"));
  if (filters.bestSellersOnly) items = items.filter((p) => p.badges.includes("best-seller"));
  if (filters.lowNoiseOnly) {
    items = items.filter(
      (p) => p.effects.noiseLevel === "silent" || p.effects.noiseLevel === "low",
    );
  }
  if (filters.wholesaleOnly) items = items.filter((p) => p.wholesaleOnly);
  if (filters.stateCode) {
    items = items.filter(
      (p) => p.availability === "all" || p.availability.includes(filters.stateCode!),
    );
  }
  return items;
}

export function sortProducts(items: Product[], sort: SortKey): Product[] {
  const sorted = [...items];
  switch (sort) {
    case "best-selling":
      return sorted.sort((a, b) => b.soldCount - a.soldCount);
    case "newest":
      return sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case "price-asc":
      return sorted.sort((a, b) => a.retailPrice - b.retailPrice);
    case "price-desc":
      return sorted.sort((a, b) => b.retailPrice - a.retailPrice);
    case "discount":
      return sorted.sort((a, b) => discount(b) - discount(a));
    case "most-reviewed":
      return sorted.sort((a, b) => b.reviewCount - a.reviewCount);
    case "wholesale-popularity":
      return sorted.sort(
        (a, b) => Number(b.wholesaleOnly) - Number(a.wholesaleOnly) || b.soldCount - a.soldCount,
      );
    case "featured":
    default:
      return sorted.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          b.soldCount - a.soldCount,
      );
  }
}

/* --------------------- Home page shortcuts ----------------------- */

export function newArrivals(limit = 10): Product[] {
  return sortProducts(applyFilters({ collection: "new-arrivals" }), "newest").slice(0, limit);
}

export function bestSellers(limit = 10): Product[] {
  return sortProducts(applyFilters({ collection: "best-sellers" }), "best-selling").slice(0, limit);
}

export function featuredProducts(limit = 8): Product[] {
  return PRODUCTS.filter((p) => p.featured).slice(0, limit);
}

export function relatedProducts(product: Product, limit = 8): Product[] {
  return PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug,
  ).slice(0, limit);
}

export function similarPriceProducts(product: Product, limit = 8): Product[] {
  return PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.retailPrice >= product.retailPrice * 0.6 &&
      p.retailPrice <= product.retailPrice * 1.5,
  )
    .sort(
      (a, b) =>
        Math.abs(a.retailPrice - product.retailPrice) -
        Math.abs(b.retailPrice - product.retailPrice),
    )
    .slice(0, limit);
}

export function frequentlyBoughtTogether(product: Product, limit = 3): Product[] {
  // Demo heuristic: same occasions, different category, best sellers first.
  return PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.categorySlug !== product.categorySlug &&
      !p.wholesaleOnly &&
      p.effects.occasions.some((o) => product.effects.occasions.includes(o)),
  )
    .sort((a, b) => b.soldCount - a.soldCount)
    .slice(0, limit);
}

export function productsWithVideos(limit = 6): Product[] {
  return PRODUCTS.filter((p) => p.badges.includes("demo-video")).slice(0, limit);
}

export function collectionProducts(slug: string): Product[] {
  const def = getCollection(slug);
  if (!def) return [];
  return applyFilters({ collection: slug });
}

export const ALL_COLOURS = [...new Set(PRODUCTS.flatMap((p) => p.effects.colours))].sort();
export const ALL_OCCASIONS = [...new Set(PRODUCTS.flatMap((p) => p.effects.occasions))].sort();
export const PRICE_BOUNDS = {
  min: Math.min(...PRODUCTS.map((p) => p.retailPrice)),
  max: Math.max(...PRODUCTS.map((p) => p.retailPrice)),
};
