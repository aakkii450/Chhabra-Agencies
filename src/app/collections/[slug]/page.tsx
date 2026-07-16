import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogView } from "@/components/catalog/CatalogView";
import { applyFilters, sortProducts } from "@/lib/catalog";
import { parseFilters, type SearchParams } from "@/lib/catalog-params";
import { COLLECTIONS, getCollection } from "@/lib/data/collections";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};
  return pageMetadata({
    title: `${collection.name} — ${collection.tagline}`,
    description: collection.description,
    path: `/collections/${collection.slug}`,
    image: collection.image,
  });
}

export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const { filters, sort } = parseFilters(sp);
  filters.collection = collection.slug;
  const products = sortProducts(applyFilters(filters), sort);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Collections", path: "/products" },
          { name: collection.name, path: `/collections/${collection.slug}` },
        ])}
      />
      <CatalogView
        title={collection.name}
        description={collection.description}
        products={products}
      />
    </>
  );
}
