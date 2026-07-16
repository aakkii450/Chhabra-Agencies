import type { Metadata } from "next";
import { CatalogView } from "@/components/catalog/CatalogView";
import { sortProducts, type SortKey } from "@/lib/catalog";
import { PRODUCTS } from "@/lib/data/products";
import { searchProducts } from "@/lib/search";
import type { SearchParams } from "@/lib/catalog-params";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Search Fireworks",
  description:
    "Search the Chhabra Agencies fireworks catalogue — with Hindi/English synonyms (anar, chakkar, phuljhari) and typo tolerance.",
  path: "/search",
  noIndex: true,
});

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const query = (Array.isArray(sp.q) ? sp.q[0] : sp.q)?.trim() ?? "";
  const sort = ((Array.isArray(sp.sort) ? sp.sort[0] : sp.sort) as SortKey) || "featured";

  let results = query ? searchProducts(PRODUCTS, query, 60) : [];
  if (sort !== "featured") results = sortProducts(results, sort);

  return (
    <CatalogView
      title={query ? `Search results for “${query}”` : "Search"}
      description={
        query
          ? `Matches across names, SKUs, categories and Hindi/English synonyms (e.g. chakri = chakkar, anar = flower pot).`
          : "Type in the search bar above to find products — we understand anar, chakkar, phuljhari, sky shot and more."
      }
      products={results}
      emptyHint={`Nothing matched “${query}”. Check the spelling or try a synonym — e.g. “anar” for flower pots, “chakkar” for spinners.`}
    />
  );
}
