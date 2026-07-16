/**
 * Lightweight intelligent search: synonym expansion + typo tolerance
 * (bounded Levenshtein) over the product catalogue. Framework-free and
 * unit-tested; can be swapped for Postgres full-text / Algolia later.
 */

import type { Product } from "@/lib/types";

/** Bidirectional synonym groups, including Hindi/English fireworks terms. */
export const SYNONYM_GROUPS: string[][] = [
  ["chakri", "chakkar", "chakra", "ground spinner", "spinner", "zameen chakkar"],
  ["anar", "flower pot", "flowerpot", "fountain", "anaar"],
  ["sky shot", "skyshot", "aerial shot", "aerial", "cake", "multi shot", "multishot", "repeater"],
  ["rocket", "raakit", "hawai"],
  ["bomb", "atom bomb", "sutli", "garland", "ladi", "laddi", "cracker string"],
  ["sparkler", "phuljhari", "fuljhari", "phooljhari", "hand sparkler"],
  ["bijli", "beejli", "small cracker"],
  ["pencil", "pensil"],
  ["snake", "saanp", "smoke"],
  ["gift box", "gift pack", "combo", "hamper", "assortment"],
  ["wholesale", "bulk", "carton", "thok"],
  ["diwali", "deepavali", "deepawali", "festival"],
  ["wedding", "shaadi", "shadi", "baraat", "barat"],
  ["loud", "sound", "noise", "awaaz"],
  ["silent", "low noise", "no sound", "quiet"],
];

function normalise(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

/** Expand a query into itself + all synonyms of any matched group member. */
export function expandQuery(query: string): string[] {
  const q = normalise(query);
  if (!q) return [];
  const terms = new Set<string>([q]);
  for (const group of SYNONYM_GROUPS) {
    if (group.some((g) => q.includes(g) || g.includes(q))) {
      group.forEach((g) => terms.add(g));
    }
  }
  return [...terms];
}

/** Bounded Levenshtein distance — bails out early above `max`. */
export function levenshtein(a: string, b: string, max = 2): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const prev = new Array(b.length + 1).fill(0).map((_, i) => i);
  const curr = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      rowMin = Math.min(rowMin, curr[j]);
    }
    if (rowMin > max) return max + 1;
    prev.splice(0, prev.length, ...curr);
  }
  return prev[b.length];
}

function fuzzyIncludes(haystack: string, needle: string): boolean {
  if (haystack.includes(needle)) return true;
  if (needle.length < 4) return false;
  const tolerance = needle.length >= 7 ? 2 : 1;
  return haystack
    .split(" ")
    .some((word) => levenshtein(word, needle, tolerance) <= tolerance);
}

export interface SearchResult<T> {
  item: T;
  score: number;
}

/** Score a product against the expanded query terms. */
export function scoreProduct(product: Product, terms: string[]): number {
  const name = normalise(product.name);
  const searchable = normalise(
    [
      product.name,
      product.sku,
      product.shortDescription,
      product.categorySlug.replace(/-/g, " "),
      product.subcategorySlug.replace(/-/g, " "),
      product.effects.effectType,
      product.effects.occasions.join(" "),
      product.collections.join(" "),
    ].join(" "),
  );
  let score = 0;
  for (const term of terms) {
    if (name === term) score += 100;
    else if (name.startsWith(term)) score += 60;
    else if (name.includes(term)) score += 40;
    else if (fuzzyIncludes(name, term)) score += 25;
    else if (searchable.includes(term)) score += 15;
    else if (fuzzyIncludes(searchable, term)) score += 8;
  }
  if (score > 0) {
    if (product.badges.includes("best-seller")) score += 6;
    if (product.badges.includes("popular")) score += 4;
    score += Math.min(5, product.soldCount / 400);
  }
  return score;
}

export function searchProducts(products: Product[], query: string, limit = 24): Product[] {
  const terms = expandQuery(query);
  if (terms.length === 0) return [];
  return products
    .map((item) => ({ item, score: scoreProduct(item, terms) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.item);
}

export const POPULAR_SEARCHES = [
  "sky shots",
  "anar",
  "chakkar",
  "sparklers",
  "gift box",
  "low noise",
  "wholesale carton",
  "diwali combo",
];
