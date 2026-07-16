import type { Metadata } from "next";
import { CatalogView } from "@/components/catalog/CatalogView";
import { applyFilters, sortProducts } from "@/lib/catalog";
import { parseFilters, type SearchParams } from "@/lib/catalog-params";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "All Fireworks — Wholesale & Retail Range",
  description:
    "Browse the complete Chhabra Agencies fireworks range: aerial cakes, anars, chakkars, sparklers, sound crackers, gift packs and wholesale cartons. Filter by price, brand, noise level and occasion.",
  path: "/products",
});

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const { filters, sort } = parseFilters(sp);
  const products = sortProducts(applyFilters(filters), sort);

  return (
    <CatalogView
      title="All Products"
      description="The complete range — every price, brand, effect and pack size in one place. All items shown are demo placeholders until the live catalogue is uploaded."
      products={products}
    />
  );
}
