import type { Metadata } from "next";
import { Building2, FileSpreadsheet, Gift, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/misc";
import { ProductGrid } from "@/components/product/ProductRow";
import { applyFilters } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { CorporateWhatsAppButton } from "@/components/events/EventWhatsAppButtons";

export const metadata: Metadata = pageMetadata({
  title: "Corporate Orders — Diwali Gifting & Event Fireworks with GST Billing",
  description:
    "Corporate fireworks orders from Chhabra Agencies: branded Diwali gift hampers for teams, event displays with safety planning, single GST invoice and organised delivery or pickup.",
  path: "/corporate-orders",
});

const POINTS = [
  { icon: Gift, title: "Team gifting", detail: "Curated low-noise hampers with an optional branded sleeve (MOQ 25). One order, every employee covered." },
  { icon: FileSpreadsheet, title: "Single GST invoice", detail: "Clean billing with HSN 36041000 — procurement-friendly documentation and quotations on letterhead." },
  { icon: Building2, title: "Event displays", detail: "Office Diwali evenings, inaugurations and annual days — stage fountains and compliant display pieces." },
  { icon: ShieldCheck, title: "Safety planning", detail: "Quantity, spacing and supervision guidance for office premises; low-noise ranges for residential areas." },
];

export default function CorporateOrdersPage() {
  const hampers = applyFilters({ category: "gift-packs" });
  return (
    <>
      <section className="glow-ember border-b border-line-soft">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center lg:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">For organisations</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Corporate Gifting & <span className="text-gradient-fire">Event Fireworks</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream-dim">
            Diwali hampers for your team, displays for your celebrations — quoted properly,
            billed cleanly and delivered on schedule.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CorporateWhatsAppButton />
            <Button size="lg" variant="secondary" href="/quote">
              Request Corporate Quote
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <SectionHeading eyebrow="Why companies order here" title="Corporate-Ready Supply" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((p) => (
            <div key={p.title} className="rounded-2xl border border-line-soft bg-charcoal p-5">
              <p.icon size={22} className="mb-2.5 text-gold" aria-hidden />
              <h2 className="text-sm font-bold">{p.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{p.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16">
        <SectionHeading
          eyebrow="Gift range"
          title="Hampers & Gift Packs"
          action={<Button variant="outline" size="sm" href="/category/gift-packs">View all packs</Button>}
        />
        <ProductGrid products={hampers} />
      </section>
    </>
  );
}
