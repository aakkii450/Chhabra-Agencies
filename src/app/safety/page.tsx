import type { Metadata } from "next";
import { AlertTriangle, Baby, CloudRain, Droplets, Flame, Home, Ruler, ShieldCheck } from "lucide-react";
import { SAFETY_POINTS } from "@/lib/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Fireworks Safety Guide — Use Responsibly",
  description:
    "The Chhabra Agencies fireworks safety guide: adult supervision, outdoor use, safe distances, water readiness, storage, misfire handling and local compliance.",
  path: "/safety",
});

const ICONS = [Baby, Home, Ruler, Droplets, Flame, ShieldCheck, CloudRain, AlertTriangle];

const DO_DONT = {
  dos: [
    "Buy from licensed sellers and keep products sealed until use",
    "Light one item at a time, at arm's length, with an agarbatti or long lighter",
    "Keep water and sand beside the lighting area, every time",
    "Wear cotton clothing; tie back loose dupattas and hair",
    "Supervise children constantly — sparklers only, and only for age 8+",
    "Soak all used and misfired items in water before disposal",
  ],
  donts: [
    "Never re-light a misfire — wait 15 minutes, then soak it in water",
    "Never hold aerial items, crackers or bombs in your hand while lighting",
    "Never light fireworks indoors, on balconies or near parked vehicles",
    "Never point rockets or shots toward people, animals or buildings",
    "Never carry fireworks in pockets or store them near heat",
    "Never use fireworks after consuming alcohol",
  ],
};

export default function SafetyPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-flame">Read before lighting</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">Fireworks Safety Guide</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Fireworks reward respect. These are the rules we repeat at our own counter every season —
        follow them and share them with everyone who&apos;ll be lighting.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SAFETY_POINTS.map((point, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <div key={point.title} className="rounded-2xl border border-line-soft bg-charcoal p-5">
              <Icon size={22} className="mb-2.5 text-flame" aria-hidden />
              <h2 className="text-sm font-bold">{point.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{point.detail}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-success/30 bg-charcoal p-6">
          <h2 className="font-display text-lg font-extrabold text-success">Always do</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-cream-dim">
            {DO_DONT.dos.map((d) => (
              <li key={d} className="flex gap-2.5">
                <span className="text-success" aria-hidden>✓</span>
                {d}
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-2xl border border-danger/30 bg-charcoal p-6">
          <h2 className="font-display text-lg font-extrabold text-danger">Never do</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-cream-dim">
            {DO_DONT.donts.map((d) => (
              <li key={d} className="flex gap-2.5">
                <span className="text-danger" aria-hidden>✕</span>
                {d}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-10 rounded-2xl border border-warning/40 bg-warning/10 p-6 text-sm leading-relaxed text-warning">
        <h2 className="flex items-center gap-2 font-bold">
          <AlertTriangle size={16} aria-hidden /> Local rules & first aid
        </h2>
        <p className="mt-2">
          Timings and permitted product types vary by city and season — follow your local
          authority&apos;s current directions. For burns: cool the area under running water for
          10–20 minutes, do not apply ice or ointments to serious burns, and seek medical help
          immediately for anything beyond a minor burn. Emergency: 112.
        </p>
        <p className="mt-2 text-xs opacity-90">
          Every product page carries item-specific lighting instructions, viewing distances and
          age guidance — read them before use.
        </p>
      </div>
    </div>
  );
}
