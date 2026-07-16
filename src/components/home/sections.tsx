/**
 * Server-rendered homepage sections. Each is a small, focused component so
 * the admin CMS can later toggle/reorder them.
 */

import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Building2,
  FileSpreadsheet,
  Flame,
  HandCoins,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";
import { SectionHeading, Badge, Rating } from "@/components/ui/misc";
import { Button } from "@/components/ui/Button";
import { ProductRow } from "@/components/product/ProductRow";
import { newArrivals } from "@/lib/catalog";
import { COLLECTIONS } from "@/lib/data/collections";
import { BRANDS } from "@/lib/data/brands";
import {
  BUDGET_RANGES,
  COMBO_PACKS,
  OCCASIONS,
  SAFETY_POINTS,
  TESTIMONIALS,
  TRUST_POINTS,
} from "@/lib/data/content";
import { formatINR } from "@/lib/utils";

/* ------------------------ 3. Shop by category --------------------- */

const CATEGORY_TILES = [
  { label: "Sky Shots", image: "/img/tiles/sky-shots.svg", href: "/category/aerial-fireworks?sub=sky-shots" },
  { label: "Flower Pots", image: "/img/tiles/flower-pots.svg", href: "/category/ground-fireworks?sub=flower-pots" },
  { label: "Chakkars", image: "/img/tiles/chakkars.svg", href: "/category/ground-fireworks?sub=ground-chakkars" },
  { label: "Sparklers", image: "/img/tiles/sparklers.svg", href: "/category/sparklers" },
  { label: "Crackers", image: "/img/tiles/crackers.svg", href: "/category/sound-fireworks" },
  { label: "Rockets", image: "/img/tiles/rockets.svg", href: "/category/aerial-fireworks?sub=rockets" },
  { label: "Gift Boxes", image: "/img/tiles/gift-boxes.svg", href: "/category/gift-packs?sub=premium-gift-boxes" },
  { label: "Family Packs", image: "/img/tiles/family-packs.svg", href: "/category/gift-packs?sub=family-packs" },
  { label: "Wholesale Cartons", image: "/img/tiles/wholesale-cartons.svg", href: "/category/wholesale" },
  { label: "Wedding Packages", image: "/img/tiles/wedding-packages.svg", href: "/wedding-fireworks" },
];

export function CategoryTiles() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionHeading
        eyebrow="Browse the range"
        title="Shop by Category"
        subtitle="From single sparkler boxes to full wholesale cartons — every category, one trusted source."
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {CATEGORY_TILES.map((tile) => (
          <Link
            key={tile.label}
            href={tile.href}
            className="group relative overflow-hidden rounded-2xl border border-line-soft"
          >
            <Image
              src={tile.image}
              alt={tile.label}
              width={480}
              height={600}
              className="aspect-4/5 w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/70 to-transparent px-3 pb-3 pt-10 text-sm font-bold group-hover:text-ember">
              {tile.label} →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------------------- 4. Trending collections ------------------- */

export function TrendingCollections() {
  const featured = COLLECTIONS.filter((c) => c.featuredOnHome);
  return (
    <section className="border-y border-line-soft bg-night-soft py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Curated for you"
          title="Trending Collections"
          subtitle="Hand-picked groupings our customers shop the most."
        />
        <div className="scrollbar-slim -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-3">
          {featured.map((col) => (
            <Link
              key={col.slug}
              href={`/collections/${col.slug}`}
              className="group relative w-72 shrink-0 snap-start overflow-hidden rounded-2xl border border-line-soft"
            >
              <Image
                src={col.image}
                alt={col.name}
                width={640}
                height={400}
                className="aspect-8/5 w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wide text-gold">
                  {col.tagline}
                </p>
                <p className="font-display text-lg font-extrabold group-hover:text-ember">
                  {col.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------- 5. New arrivals ------------------------ */

export function NewArrivalsSection() {
  const products = newArrivals(10);
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionHeading
        eyebrow="Just landed"
        title="New Arrivals"
        subtitle="Fresh season stock — quick-view any card or add it straight to your cart."
        action={
          <Button variant="outline" size="sm" href="/collections/new-arrivals">
            View all
          </Button>
        }
      />
      <ProductRow products={products} />
    </section>
  );
}

/* ------------------------- 6. Wholesale deals ---------------------- */

const WHOLESALE_POINTS = [
  { icon: HandCoins, title: "Bulk pricing", detail: "Slab rates on cartons and case packs — sharper with volume." },
  { icon: Warehouse, title: "Carton quantities", detail: "Factory-sealed master cartons from single production lots." },
  { icon: Users, title: "Distributor support", detail: "Territory starter packs and reorder planning for the season." },
  { icon: FileSpreadsheet, title: "GST invoicing", detail: "Clean invoices with HSN 36041000 — input credit ready." },
  { icon: Truck, title: "Transport assistance", detail: "Approved explosive-licensed transporters, LR shared on WhatsApp." },
  { icon: BadgeCheck, title: "Advance-payment benefits", detail: "Priority allocation and better rates for advance-paying buyers." },
];

export function WholesaleDeals() {
  return (
    <section id="wholesale-deals" className="border-y border-line-soft bg-gradient-to-b from-night-soft to-night py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading
              eyebrow="For the trade"
              title="Wholesale Deals for Approved Buyers"
              subtitle="Since 1990 we have supplied wholesalers, distributors and seasonal retailers across Uttarakhand and neighbouring states — with verified pricing, honest stock positions and dispatch you can plan around."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {WHOLESALE_POINTS.map((point) => (
                <div key={point.title} className="rounded-2xl border border-line-soft bg-charcoal p-4">
                  <point.icon size={20} className="mb-2 text-gold" aria-hidden />
                  <h3 className="text-sm font-bold">{point.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{point.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-gold/25 bg-charcoal p-7 shadow-glow lg:sticky lg:top-36">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Verified buyers get</p>
            <ul className="mt-4 space-y-3 text-sm text-cream-dim">
              {[
                "Customer-specific wholesale pricing",
                "Tier discounts (Silver / Gold / Platinum)",
                "Carton & bulk quantities with MOQ clarity",
                "Quotations, bulk cart and one-click reorder",
                "GST invoice downloads & statements",
                "Dedicated account manager on WhatsApp",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Sparkles size={14} className="mt-0.5 shrink-0 text-ember" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2.5">
              <Button className="w-full" href="/wholesale/register">
                Apply for Wholesale Account
              </Button>
              <Button variant="secondary" className="w-full" href="/wholesale#price-list">
                Download / Request Price List
              </Button>
              <Button variant="outline" className="w-full" href="/contact?topic=wholesale">
                Talk to Wholesale Team
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------- 7. Shop by budget ---------------------- */

export function BudgetShop() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionHeading
        eyebrow="Every pocket welcome"
        title="Shop by Budget"
        subtitle="Budget bands are managed from the admin panel and update across the site."
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {BUDGET_RANGES.map((range) => {
          const href =
            range.id === "b6"
              ? "/category/wholesale"
              : range.max
                ? `/products?min=${range.min}&max=${range.max}`
                : `/products?min=${range.min}`;
          return (
            <Link
              key={range.id}
              href={href}
              className="group rounded-2xl border border-line-soft bg-charcoal p-5 transition-colors hover:border-ember/50"
            >
              <p className="font-display text-lg font-extrabold text-gold group-hover:text-ember">
                {range.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{range.description}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* --------------------- 8. Diwali combination packs ----------------- */

export function ComboPacksSection() {
  return (
    <section className="border-y border-line-soft bg-night-soft py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="One box, sorted"
          title="Diwali Combination Packs"
          subtitle="Balanced assortments for every group size — advance booking recommended for the season."
          action={
            <Button variant="outline" size="sm" href="/diwali-booking">
              Advance booking
            </Button>
          }
        />
        <div className="scrollbar-slim -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-3">
          {COMBO_PACKS.map((combo) => (
            <article
              key={combo.id}
              className="w-72 shrink-0 snap-start rounded-2xl border border-line-soft bg-charcoal"
            >
              <Link href={`/product/${combo.slug}`} className="block overflow-hidden rounded-t-2xl">
                <Image
                  src={combo.image}
                  alt={combo.name}
                  width={600}
                  height={400}
                  className="aspect-3/2 w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </Link>
              <div className="space-y-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold">
                    <Link href={`/product/${combo.slug}`} className="hover:text-ember">
                      {combo.name}
                    </Link>
                  </h3>
                  <Badge kind={combo.tier === "wholesale" ? "wholesale-only" : "popular"}>
                    {combo.tier}
                  </Badge>
                </div>
                <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-muted">
                  <div><dt className="inline font-semibold text-cream-dim">{combo.productCount}</dt> <dd className="inline">products</dd></div>
                  <div><dt className="inline font-semibold text-cream-dim">{combo.celebrationDuration}</dt> <dd className="inline sr-only">duration</dd></div>
                  <div className="col-span-2"><dd className="inline">Ideal for {combo.idealGroupSize}</dd></div>
                </dl>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-lg font-extrabold">{formatINR(combo.retailPrice)}</span>
                  <span className="text-xs text-muted line-through">{formatINR(combo.mrp)}</span>
                  <span className="text-xs font-bold text-success">Save {combo.savingsPct}%</span>
                </div>
                <p className="text-[11px] text-muted">
                  {combo.stock > 0 ? `${combo.stock} in stock` : "Out of stock"} •{" "}
                  {combo.wholesaleEligible ? "Wholesale eligible" : "Retail only"}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------- 9. Shop for an occasion ------------------- */

export function OccasionCards() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionHeading
        eyebrow="Made for the moment"
        title="Shop for an Occasion"
        subtitle="Editorial picks for the celebrations that matter — from Diwali nights to territory distribution."
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {OCCASIONS.map((occ) => (
          <Link
            key={occ.slug}
            href={occ.href}
            className="group relative overflow-hidden rounded-2xl border border-line-soft"
          >
            <Image
              src={occ.image}
              alt={occ.name}
              width={640}
              height={800}
              className="aspect-4/5 w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/50 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <h3 className="font-display text-lg font-extrabold">{occ.name}</h3>
              <p className="mt-0.5 line-clamp-2 text-xs text-cream-dim">{occ.headline}</p>
              <p className="mt-2 text-xs font-bold text-ember opacity-0 transition-opacity group-hover:opacity-100">
                {occ.ctaLabel} →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ------------------------- 10. Featured brands --------------------- */

export function BrandCarousel() {
  const doubled = [...BRANDS, ...BRANDS];
  return (
    <section className="border-y border-line-soft bg-night-soft py-10" aria-label="Featured brands">
      <div className="mx-auto max-w-7xl px-4">
        <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.25em] text-muted">
          Featured manufacturing partners — placeholder logos until approved
        </p>
        <div className="overflow-hidden" role="presentation">
          <div className="flex w-max animate-marquee gap-8 motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
            {doubled.map((brand, i) => (
              <Image
                key={`${brand.slug}-${i}`}
                src={brand.logo}
                alt={i < BRANDS.length ? `${brand.name} (placeholder logo)` : ""}
                aria-hidden={i >= BRANDS.length}
                width={200}
                height={80}
                className="h-16 w-auto opacity-70 transition-opacity hover:opacity-100"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------- 12. Why choose us ------------------------- */

const TRUST_ICONS = [Flame, Building2, Users, Warehouse, FileSpreadsheet, BadgeCheck, HandCoins, ShieldCheck, Truck, Sparkles];

export function WhyChoose() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeading
        center
        eyebrow="Since 1990"
        title="Why Choose Chhabra Agencies"
        subtitle="Three decades of festival seasons, one standard: supply people can rely on."
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
        {TRUST_POINTS.map((point, i) => {
          const Icon = TRUST_ICONS[i % TRUST_ICONS.length];
          return (
            <div key={point.title} className="rounded-2xl border border-line-soft bg-charcoal p-4 text-center">
              <Icon size={22} className="mx-auto mb-2.5 text-ember" aria-hidden />
              <h3 className="text-[13px] font-bold leading-snug">{point.title}</h3>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">{point.detail}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------ 13. Customer reviews --------------------- */

export function ReviewsSection() {
  return (
    <section className="border-y border-line-soft bg-night-soft py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Word of mouth"
          title="What Customers Say"
          subtitle="Placeholder testimonials shown below — real verified reviews will replace these via the admin panel."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t) => (
            <figure key={t.id} className="flex flex-col rounded-2xl border border-line-soft bg-charcoal p-5">
              <Rating value={t.rating} />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-cream-dim">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 border-t border-line-soft pt-3">
                <p className="text-sm font-bold">{t.authorLabel}</p>
                <p className="text-xs text-muted">
                  {t.customerType} • {t.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- 14. Safety & responsible use ------------------ */

export function SafetySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="rounded-3xl border border-flame/25 bg-gradient-to-br from-charcoal to-night-soft p-7 sm:p-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-flame">
              <ShieldCheck size={15} aria-hidden /> Non-negotiable
            </p>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Safety & Responsible Use
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Fireworks reward respect. Read our full guide before the season — and share it with
              everyone who&apos;ll be lighting.
            </p>
          </div>
          <Button variant="outline" href="/safety">
            Read the Safety Guide
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SAFETY_POINTS.map((point) => (
            <div key={point.title} className="rounded-xl border border-line-soft bg-night/50 p-4">
              <h3 className="text-sm font-bold text-cream">{point.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">{point.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
