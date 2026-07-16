import type { Metadata } from "next";
import { Car, Clock, IdCard, MapPin, PackageCheck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";
import { JsonLd, localBusinessJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Store & Pickup Location — Gadarpur, Uttarakhand",
  description:
    "Visit Chhabra Agencies in Gadarpur, Udham Singh Nagar, Uttarakhand for retail purchase and order pickup. Licensed fireworks storage, GST billing, seasonal timings.",
  path: "/store-location",
});

const PICKUP_STEPS = [
  { icon: PackageCheck, title: "Order & pay", detail: "Place your order online (or on WhatsApp) and complete payment / choose cash at pickup." },
  { icon: Clock, title: "Wait for 'Ready'", detail: "We confirm a pickup slot when your order status becomes Ready for Pickup." },
  { icon: IdCard, title: "Carry ID", detail: "Bring the order number and a valid ID matching the booking name — fireworks are released only to the booked adult." },
  { icon: Car, title: "Collect safely", detail: "Park in the loading area; our team helps load cartons. Keep stock flat, dry and away from heat while transporting." },
];

export default function StoreLocationPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <JsonLd data={localBusinessJsonLd()} />
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Store & Pickup Location</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Retail counter and licensed godown in Gadarpur — walk in for the range, or collect your
        online order at a confirmed slot.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-line-soft">
          <div className="flex aspect-video items-center justify-center bg-charcoal">
            <div className="text-center">
              <MapPin size={40} className="mx-auto text-ember" aria-hidden />
              <p className="mt-3 text-sm font-bold">Map placeholder</p>
              <p className="mx-auto mt-1 max-w-xs text-xs text-muted">
                Embed Google Maps here once the exact plus-code/pin is confirmed by Chhabra
                Agencies.
              </p>
              <Button variant="outline" size="sm" href={BUSINESS.mapUrl} external className="mt-4">
                Open in Google Maps
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-line-soft bg-charcoal p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <MapPin size={17} className="text-ember" aria-hidden /> Address
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-cream-dim">
              {BUSINESS.name}
              <br />
              {BUSINESS.address.line1}
              <br />
              {BUSINESS.address.district}, {BUSINESS.address.stateName} — {BUSINESS.address.pin}
            </p>
            <p className="mt-2 text-xs text-faint">[PLACEHOLDER — confirm the exact address line]</p>
          </div>
          <div className="rounded-2xl border border-line-soft bg-charcoal p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <Clock size={17} className="text-ember" aria-hidden /> Timings
            </h2>
            <p className="mt-2 text-sm text-cream-dim">{BUSINESS.timings}</p>
          </div>
          <div className="rounded-2xl border border-line-soft bg-charcoal p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <ShieldCheck size={17} className="text-ember" aria-hidden /> Licensed premises
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{BUSINESS.licenceNote}</p>
          </div>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="mb-6 font-display text-2xl font-extrabold">How Pickup Works</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PICKUP_STEPS.map((s) => (
            <div key={s.title} className="rounded-2xl border border-line-soft bg-charcoal p-5">
              <s.icon size={22} className="mb-2.5 text-gold" aria-hidden />
              <h3 className="text-sm font-bold">{s.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
