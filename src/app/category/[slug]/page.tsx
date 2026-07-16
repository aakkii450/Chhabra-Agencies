import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogView } from "@/components/catalog/CatalogView";
import { applyFilters, sortProducts } from "@/lib/catalog";
import { parseFilters, type SearchParams } from "@/lib/catalog-params";
import { CATEGORIES, getCategory, getSubcategory } from "@/lib/data/categories";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return pageMetadata({
    title: `${category.name} — ${category.tagline}`,
    description: category.description,
    path: `/category/${category.slug}`,
    image: category.image,
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const category = getCategory(slug);
  if (!category) notFound();

  const { filters, sort } = parseFilters(sp);
  filters.category = category.slug;
  const products = sortProducts(applyFilters(filters), sort);
  const activeSub = filters.subcategory
    ? getSubcategory(category.slug, filters.subcategory)
    : undefined;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: category.name, path: `/category/${category.slug}` },
          ...(activeSub
            ? [{ name: activeSub.name, path: `/category/${category.slug}?sub=${activeSub.slug}` }]
            : []),
        ])}
      />
      <CatalogView
        title={activeSub ? `${category.name} — ${activeSub.name}` : category.name}
        description={category.description}
        products={products}
        subcategories={category.subcategories}
        emptyHint={
          category.slug === "wholesale"
            ? "Wholesale items are visible to everyone but priced after wholesale login. Try clearing filters."
            : undefined
        }
      />
    </>
  );
}
