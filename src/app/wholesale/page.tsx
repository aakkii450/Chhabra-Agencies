import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  FileSpreadsheet,
  HandCoins,
  ShieldCheck,
  Truck,
  Warehouse,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/misc";
import { ProductGrid } from "@/components/product/ProductRow";
import { applyFilters } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { PriceListActions } from "@/components/wholesale/PriceListActions";

export const metadata: Metadata = pageMetadata({
  title: "Wholesale Fireworks Supplier — Cartons, Bulk Deals & Distributor Packs",
  description:
    "Wholesale fireworks supply from Gadarpur, Uttarakhand since 1990. Sivakasi-direct cartons, slab pricing for approved buyers, GST invoicing, approved transporters and advance-payment benefits.",
  path: "/wholesale",
});

const STEPS = [
  { step: "1", title: "Apply online", detail: "Submit business details, GSTIN and a business document — takes five minutes." },
  { step: "2", title: "Verification", detail: "Our team verifies and approves accounts, usually within 1–2 working days." },
  { step: "3", title: "See your prices", detail: "Log in to view slab pricing, carton MOQs and your tier discounts." },
  { step: "4", title: "Order & dispatch", detail: "Pay advance, we pack from single lots and dispatch via approved transporters." },
];

const BENEFITS = [
  { icon: HandCoins, title: "Slab pricing", detail: "Carton and case-pack rates that improve with volume, reviewed each season." },
  { icon: Warehouse, title: "Licensed godown", detail: "Dry, compliant storage — stock survives the monsoon intact." },
  { icon: FileSpreadsheet, title: "GST statements", detail: "Invoices with HSN 36041000 plus season-end statements for your accountant." },
  { icon: Truck, title: "Transport booking", detail: "Explosive-licensed transporters, LR on WhatsApp, freight to-pay or self-arranged." },
  { icon: BadgeCheck, title: "Advance-payment priority", detail: "Advance buyers get allocation priority and the sharpest rates. Credit only by explicit approval." },
  { icon: ShieldCheck, title: "Honest stock positions", detail: "Live availability — we never book what we can't supply." },
];

export default function WholesalePage() {
  const wholesaleProducts = applyFilters({ category: "wholesale" });

  return (
    <>
      {/* Hero */}
      <section className="glow-ember border-b border-line-soft">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
            Wholesale • Since 1990
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] sm:text-5xl">
            Fireworks supply your season can <span className="text-gradient-fire">depend on</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream-dim">
            We supply wholesalers, distributors and seasonal retailers with Sivakasi-direct
            cartons, verified pricing and dispatch through approved transporters — from our
            licensed godown in Gadarpur, Uttarakhand.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" href="/wholesale/register">
              Apply for Wholesale Account
            </Button>
            <Button size="lg" variant="secondary" href="/account/wholesale">
              Wholesale Login
            </Button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <SectionHeading eyebrow="Simple by design" title="How Wholesale Works" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.step} className="rounded-2xl border border-line-soft bg-charcoal p-5">
              <span className="font-display text-3xl font-extrabold text-ember/60">{s.step}</span>
              <h3 className="mt-2 text-sm font-bold">{s.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="border-y border-line-soft bg-night-soft py-14">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading eyebrow="Why buy from us" title="Built for Trade Buyers" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b) => (
              <div key={b.title} className="rounded-2xl border border-line-soft bg-charcoal p-5">
                <b.icon size={22} className="mb-2.5 text-gold" aria-hidden />
                <h3 className="text-sm font-bold">{b.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{b.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Price list */}
      <section id="price-list" className="mx-auto max-w-7xl scroll-mt-32 px-4 py-14">
        <div className="rounded-3xl border border-gold/25 bg-charcoal p-7 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Wholesale Price List
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                Approved buyers can download the current season price list from their dashboard.
                Not registered yet? Request it on WhatsApp and our team will share the list along
                with carton MOQs and freight guidance for your district.
              </p>
              <p className="mt-3 text-xs text-faint">
                Prices are wholesale-confidential — please don&apos;t reshare publicly.
              </p>
            </div>
            <PriceListActions />
          </div>
        </div>
      </section>

      {/* Wholesale catalogue */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <SectionHeading
          eyebrow="Carton range"
          title="Wholesale Cartons & Bulk Deals"
          subtitle="Prices unlock after wholesale login — everyone can browse the range and MOQs."
          action={
            <Button variant="outline" size="sm" href="/category/wholesale">
              View all wholesale
            </Button>
          }
        />
        <ProductGrid products={wholesaleProducts} />
        <p className="mt-8 text-center text-sm text-muted">
          Looking for something specific?{" "}
          <Link href="/quote" className="font-semibold text-ember hover:underline">
            Request a custom quotation →
          </Link>
        </p>
      </section>
    </>
  );
}
