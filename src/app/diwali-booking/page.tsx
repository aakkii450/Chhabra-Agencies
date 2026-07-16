import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, Gift, PackageCheck, Percent } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/misc";
import { ComboPacksSection } from "@/components/home/sections";
import { ProductGrid } from "@/components/product/ProductRow";
import { collectionProducts } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { DiwaliWhatsAppButton } from "@/components/events/EventWhatsAppButtons";

export const metadata: Metadata = pageMetadata({
  title: "Diwali Advance Booking — Reserve Combos & Cartons Early",
  description:
    "Book Diwali fireworks in advance with Chhabra Agencies: family combos, gift boxes and wholesale cartons reserved against advance payment before seasonal demand peaks.",
  path: "/diwali-booking",
});

const BENEFITS = [
  { icon: PackageCheck, title: "Guaranteed allocation", detail: "Booked stock is packed and labelled in your name before the rush." },
  { icon: Percent, title: "Early-bird pricing", detail: "Advance bookings lock pre-season rates on combos and cartons." },
  { icon: Gift, title: "Full selection", detail: "Popular combos genuinely sell out 2–3 weeks before Diwali — early birds choose from everything." },
  { icon: CalendarClock, title: "Flexible collection", detail: "Pick up any day before Diwali, or schedule wholesale dispatch in October." },
];

export default function DiwaliBookingPage() {
  const picks = collectionProducts("diwali-best-sellers").slice(0, 8);
  return (
    <>
      <section className="glow-ember border-b border-line-soft">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center lg:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Season 2026</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Diwali <span className="text-gradient-fire">Advance Booking</span> is Open
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream-dim">
            Reserve popular items and combination packs before seasonal demand peaks — pay an
            advance, we hold your stock, you celebrate without the last-week scramble.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <DiwaliWhatsAppButton />
            <Button size="lg" variant="secondary" href="/collections/diwali-specials">
              Browse Diwali Specials
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <SectionHeading eyebrow="Why book early" title="Advance Booking Benefits" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b) => (
            <div key={b.title} className="rounded-2xl border border-line-soft bg-charcoal p-5">
              <b.icon size={22} className="mb-2.5 text-gold" aria-hidden />
              <h2 className="text-sm font-bold">{b.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{b.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 rounded-xl border border-line-soft bg-charcoal px-4 py-3 text-xs leading-relaxed text-muted">
          How it works: choose items → pay the advance (full or part, as agreed) → we reserve and
          store your stock in the licensed godown → collect at your slot or take October dispatch.
          Booking advances follow the{" "}
          <Link href="/policies/cancellation" className="text-ember hover:underline">
            cancellation policy
          </Link>
          .
        </p>
      </section>

      <ComboPacksSection />

      <section className="mx-auto max-w-7xl px-4 py-14">
        <SectionHeading
          eyebrow="Most booked"
          title="Diwali Best Sellers"
          action={<Button variant="outline" size="sm" href="/collections/diwali-best-sellers">View all</Button>}
        />
        <ProductGrid products={picks} />
      </section>
    </>
  );
}
