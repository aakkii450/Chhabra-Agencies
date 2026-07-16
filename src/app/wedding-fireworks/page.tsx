import type { Metadata } from "next";
import { Camera, Music4, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/misc";
import { ProductGrid } from "@/components/product/ProductRow";
import { collectionProducts } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { WeddingWhatsAppButton } from "@/components/events/EventWhatsAppButtons";

export const metadata: Metadata = pageMetadata({
  title: "Wedding Fireworks — Baraat, Varmala & Finale Packages",
  description:
    "Wedding fireworks supplier in Uttarakhand: baraat garlands, electric sparklers, colour smoke for photos, stage fountains and premium sky finales — planned and packed by function.",
  path: "/wedding-fireworks",
});

const MOMENTS = [
  { icon: Music4, title: "The Baraat", detail: "Garland ladis timed to the procession and electric sparklers for the welcome line — sound that walks with you." },
  { icon: Camera, title: "Photo Moments", detail: "Daytime colour smoke and low-noise fountains — vivid, silent and completely photogenic for haldi and entries." },
  { icon: Sparkles, title: "Varmala & Stage", detail: "Synchronized silver stage fountains for the varmala, cake and reveal moments. Low noise, big visual." },
  { icon: Star, title: "The Finale", detail: "100-shot cakes and peacock shells fired from a cordoned area — a professional-looking night-sky finish." },
];

export default function WeddingFireworksPage() {
  const products = collectionProducts("wedding-specials");
  return (
    <>
      <section className="glow-ember border-b border-line-soft">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center lg:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Shaadi season, sorted</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Wedding Fireworks, <span className="text-gradient-fire">Baraat to Finale</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream-dim">
            We plan quantities, sequence items to your functions and pack everything labelled by
            moment — so the right piece fires at the right time.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <WeddingWhatsAppButton />
            <Button size="lg" variant="secondary" href="/quote">
              Request a Package Quote
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <SectionHeading eyebrow="Sequenced by moment" title="Four Moments We Plan For" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MOMENTS.map((m) => (
            <div key={m.title} className="rounded-2xl border border-line-soft bg-charcoal p-5">
              <m.icon size={22} className="mb-2.5 text-gold" aria-hidden />
              <h2 className="text-sm font-bold">{m.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{m.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-xs leading-relaxed text-warning">
          Venue permission and local rules apply to aerial items — confirm with your venue and
          local authority. We advise on compliant alternatives (colour smoke, stage fountains,
          sparklers) where aerial fireworks aren&apos;t permitted. Book 2–3 weeks ahead; wedding
          dates can&apos;t move.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16">
        <SectionHeading
          eyebrow="The range"
          title="Wedding Specials"
          action={<Button variant="outline" size="sm" href="/collections/wedding-specials">View collection</Button>}
        />
        <ProductGrid products={products} />
      </section>
    </>
  );
}
