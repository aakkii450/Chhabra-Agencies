import type { Metadata } from "next";
import Link from "next/link";
import {
  CircleHelp,
  FileText,
  MapPin,
  MessageCircle,
  PackageSearch,
  ShieldCheck,
  Store,
  Truck,
} from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: "Help Centre — Support for Orders, Wholesale & Delivery",
  description:
    "Chhabra Agencies help centre: track orders, wholesale registration help, pickup and freight guidance, cancellations, safety information and contact options.",
  path: "/help",
});

const TOPICS = [
  { icon: PackageSearch, title: "Track your order", detail: "Live status with your order number and phone.", href: "/track-order" },
  { icon: Store, title: "Pickup from Gadarpur", detail: "Slots, ID requirements and loading help.", href: "/store-location" },
  { icon: Truck, title: "Freight & transport", detail: "How wholesale dispatch and to-pay freight work.", href: "/policies/shipping" },
  { icon: FileText, title: "Wholesale accounts", detail: "Registration, approval, tiers and price lists.", href: "/wholesale" },
  { icon: CircleHelp, title: "FAQ", detail: "Payments, GST invoices, MOQs, cancellations and more.", href: "/faq" },
  { icon: ShieldCheck, title: "Safety guide", detail: "The eight rules plus product-specific instructions.", href: "/safety" },
  { icon: MapPin, title: "Serviceability", detail: "Change your location to see availability and checkout options.", href: "/faq#f12" },
  { icon: MessageCircle, title: "Talk to us", detail: "WhatsApp-first support during business hours.", href: "/contact" },
];

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Help Centre</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Pick a topic — or message us on WhatsApp and a human replies during business hours (
        {BUSINESS.timings.split("•")[0].trim()}).
      </p>
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TOPICS.map((t) => (
          <Link
            key={t.title}
            href={t.href}
            className="group rounded-2xl border border-line-soft bg-charcoal p-5 transition-colors hover:border-ember/50"
          >
            <t.icon size={22} className="mb-2.5 text-ember" aria-hidden />
            <h2 className="text-sm font-bold group-hover:text-ember">{t.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">{t.detail}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
