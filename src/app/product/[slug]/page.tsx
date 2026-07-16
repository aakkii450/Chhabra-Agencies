import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/pdp/Gallery";
import { BuyBox } from "@/components/pdp/BuyBox";
import { InfoTabs } from "@/components/pdp/InfoTabs";
import { RecentlyViewed } from "@/components/pdp/RecentlyViewed";
import { ProductRow } from "@/components/product/ProductRow";
import { SectionHeading } from "@/components/ui/misc";
import {
  frequentlyBoughtTogether,
  relatedProducts,
  similarPriceProducts,
} from "@/lib/catalog";
import { getCategory } from "@/lib/data/categories";
import { PRODUCTS, getProduct } from "@/lib/data/products";
import { unitPrice } from "@/lib/pricing";
import { getSessionUser } from "@/lib/auth/session";
import { approvedReviewsForProduct, getDb } from "@/lib/server/store";
import { JsonLd, breadcrumbJsonLd, pageMetadata, productJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: `${product.name} — ${product.effects.effectType}`,
    description: `${product.shortDescription} MOQ ${product.moqRetail}, ${product.technical.cartonQuantity}/carton. GST invoice with HSN ${product.hsnCode}. Demo listing.`,
    path: `/product/${product.slug}`,
    image: product.images[0],
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const sub = category?.subcategories.find((s) => s.slug === product.subcategorySlug);

  // Wholesale pricing is computed server-side, only for approved accounts.
  const user = await getSessionUser();
  const profile = user ? getDb().wholesaleProfiles.get(user.id) : undefined;
  const wholesaleUnitPrice =
    profile?.status === "approved"
      ? unitPrice(product, { wholesaleProfile: profile })
      : null;

  const reviews = approvedReviewsForProduct(product.id);
  const fbt = frequentlyBoughtTogether(product);
  const related = relatedProducts(product);
  const similar = similarPriceProducts(product);

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          ...(category ? [{ name: category.name, path: `/category/${category.slug}` }] : []),
          { name: product.name, path: `/product/${product.slug}` },
        ])}
      />

      <div className="mx-auto max-w-7xl px-4 py-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href="/" className="hover:text-ember">Home</Link></li>
            <li aria-hidden>/</li>
            {category && (
              <>
                <li>
                  <Link href={`/category/${category.slug}`} className="hover:text-ember">
                    {category.name}
                  </Link>
                </li>
                <li aria-hidden>/</li>
              </>
            )}
            {sub && (
              <>
                <li>
                  <Link
                    href={`/category/${product.categorySlug}?sub=${sub.slug}`}
                    className="hover:text-ember"
                  >
                    {sub.name}
                  </Link>
                </li>
                <li aria-hidden>/</li>
              </>
            )}
            <li aria-current="page" className="text-cream-dim">{product.name}</li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr]">
          <Gallery product={product} />
          <BuyBox product={product} wholesaleUnitPrice={wholesaleUnitPrice} />
        </div>

        <InfoTabs product={product} reviews={reviews} />
      </div>

      {fbt.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-6">
          <SectionHeading title="Frequently Bought Together" />
          <ProductRow products={fbt} />
        </section>
      )}
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl border-t border-line-soft px-4 py-10">
          <SectionHeading title={`More in ${category?.name ?? "this category"}`} />
          <ProductRow products={related} />
        </section>
      )}
      {similar.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-6">
          <SectionHeading title="Similar Price Range" />
          <ProductRow products={similar} />
        </section>
      )}

      <RecentlyViewed currentProductId={product.id} />
    </>
  );
}
