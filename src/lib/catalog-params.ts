import type { CatalogFilters, SortKey } from "@/lib/catalog";
import type { NoiseLevel, PackKey } from "@/lib/types";

export type SearchParams = Record<string, string | string[] | undefined>;

function first(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

function csv(v: string | string[] | undefined): string[] | undefined {
  const s = first(v);
  return s ? s.split(",").filter(Boolean) : undefined;
}

function num(v: string | string[] | undefined): number | undefined {
  const s = first(v);
  if (!s) return undefined;
  const n = Number(s);
  return Number.isFinite(n) ? n : undefined;
}

/** Parse URL search params into typed catalogue filters (server-safe). */
export function parseFilters(sp: SearchParams): { filters: CatalogFilters; sort: SortKey } {
  const filters: CatalogFilters = {
    subcategory: first(sp.sub),
    brands: csv(sp.brand),
    minPrice: num(sp.min),
    maxPrice: num(sp.max),
    occasions: csv(sp.occ),
    noiseLevels: csv(sp.noise) as NoiseLevel[] | undefined,
    minShots: num(sp.shots),
    colours: csv(sp.colour),
    packKeys: csv(sp.pack) as PackKey[] | undefined,
    inStockOnly: first(sp.stock) === "1",
    newOnly: first(sp.new) === "1",
    bestSellersOnly: first(sp.best) === "1",
    lowNoiseOnly: first(sp.lownoise) === "1",
    wholesaleOnly: first(sp.wholesale) === "1",
  };
  const sort = (first(sp.sort) as SortKey) || "featured";
  return { filters, sort };
}
