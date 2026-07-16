import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/misc";
import { TRUST_POINTS } from "@/lib/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us — Family-Run Fireworks Business Since 1990",
  description:
    "Chhabra Agencies is a family-run fireworks wholesale and retail business in Gadarpur, Uttarakhand, operating since 1990 with direct Sivakasi sourcing and licensed storage.",
  path: "/about",
});

const MILESTONES = [
  { year: "1990", text: "Chhabra Agencies begins trading fireworks from Gadarpur, Uttarakhand." },
  { year: "1990s", text: "Direct sourcing relationships established with Sivakasi manufacturing units." },
  { year: "2000s", text: "Licensed godown storage added; wholesale supply expands across the region." },
  { year: "2010s", text: "Second generation joins; distributor network and event supply grow." },
  { year: "Today", text: "Serving wholesalers, distributors, retailers, families and event buyers — now with structured digital ordering." },
];

export default function AboutPage() {
  return (
    <>
      <section className="glow-ember border-b border-line-soft">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center lg:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Since 1990</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Three decades of <span className="text-gradient-fire">light, sound and trust</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream-dim">
            Chhabra Agencies is a family-run fireworks business from Gadarpur, Uttarakhand. Since
            1990 we have done one thing with complete focus: source dependable fireworks directly
            from Sivakasi&apos;s manufacturers and supply them — honestly priced and properly
            stored — to wholesalers, distributors, retailers, families and event organisers.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14">
        <SectionHeading eyebrow="Our story" title="From one counter to a supply network" />
        <div className="space-y-5 text-sm leading-relaxed text-cream-dim">
          <p>
            The fireworks trade runs on trust more than any catalogue. A carton booked in July must
            arrive intact in October; a price quoted in the morning must hold in the evening; a
            product recommended for a family courtyard must behave exactly as promised. Building
            that trust, season after season, is the whole story of our business.
          </p>
          <p>
            We buy directly from selected manufacturing units in Sivakasi, Tamil Nadu — the heart
            of Indian pyrotechnics — choosing products lot by lot rather than stocking everything
            made. Our licensed godown in Gadarpur keeps stock dry, safe and compliant through the
            monsoon, so what reaches your shop or your celebration performs the way it should.
          </p>
          <p>
            Today the second generation runs operations alongside the first, and this platform is
            the next step: structured digital ordering, transparent serviceability, GST-clean
            billing and the same personal accountability that a family business owes every
            customer.
          </p>
        </div>
      </section>

      <section className="border-y border-line-soft bg-night-soft py-14">
        <div className="mx-auto max-w-4xl px-4">
          <SectionHeading eyebrow="Journey" title="Milestones" />
          <ol className="relative space-y-6 border-l border-line pl-6">
            {MILESTONES.map((m) => (
              <li key={m.year} className="relative">
                <span className="absolute -left-[30px] top-1 h-3 w-3 rounded-full border-2 border-ember bg-night" aria-hidden />
                <p className="font-display text-sm font-extrabold text-gold">{m.year}</p>
                <p className="mt-0.5 text-sm text-cream-dim">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <SectionHeading center eyebrow="What we stand on" title="The Chhabra Agencies Standard" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {TRUST_POINTS.map((point) => (
            <div key={point.title} className="rounded-2xl border border-line-soft bg-charcoal p-4 text-center">
              <h3 className="text-[13px] font-bold leading-snug">{point.title}</h3>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">{point.detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/wholesale/register">Become a Wholesale Partner</Button>
          <Button variant="secondary" href="/store-location">Visit Us in Gadarpur</Button>
          <Button variant="outline" href="/contact">Contact Us</Button>
        </div>
      </section>
    </>
  );
}
