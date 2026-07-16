import { describe, expect, it } from "vitest";
import { expandQuery, levenshtein, searchProducts } from "@/lib/search";
import { PRODUCTS } from "@/lib/data/products";

describe("synonym expansion", () => {
  it("maps chakri to chakkar", () => {
    const terms = expandQuery("chakri");
    expect(terms).toContain("chakkar");
  });

  it("maps anar to flower pot", () => {
    const terms = expandQuery("anar");
    expect(terms).toContain("flower pot");
  });

  it("maps sky shot to aerial", () => {
    const terms = expandQuery("sky shot");
    expect(terms).toContain("aerial");
  });
});

describe("levenshtein", () => {
  it("computes distances", () => {
    expect(levenshtein("anar", "anar")).toBe(0);
    expect(levenshtein("sparkler", "sparklar", 2)).toBe(1);
  });

  it("bails out early above max", () => {
    expect(levenshtein("abc", "xyzuvw", 2)).toBeGreaterThan(2);
  });
});

describe("searchProducts", () => {
  it("finds anars via Hindi term", () => {
    const results = searchProducts(PRODUCTS, "anar");
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((p) => p.subcategorySlug === "flower-pots")).toBe(true);
  });

  it("finds chakkars via 'chakri' spelling", () => {
    const results = searchProducts(PRODUCTS, "chakri");
    expect(results.some((p) => p.subcategorySlug === "ground-chakkars")).toBe(true);
  });

  it("tolerates typos (sparklar → sparkler)", () => {
    const results = searchProducts(PRODUCTS, "sparklar");
    expect(results.some((p) => p.categorySlug === "sparklers")).toBe(true);
  });

  it("returns empty for empty queries", () => {
    expect(searchProducts(PRODUCTS, "  ")).toHaveLength(0);
  });
});
