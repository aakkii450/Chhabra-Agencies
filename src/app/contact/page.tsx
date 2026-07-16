import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — Wholesale Desk, Support & Store",
  description:
    "Contact Chhabra Agencies in Gadarpur, Uttarakhand — wholesale enquiries, order support, price lists and callbacks. WhatsApp-first support during business hours.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Contact Us</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Wholesale enquiries, order help, price lists, callbacks — tell us what you need. WhatsApp
        gets the fastest response during business hours.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <InfoCard icon={<MapPin size={18} aria-hidden />} title="Store & godown">
            {BUSINESS.address.line1}, {BUSINESS.address.district},<br />
            {BUSINESS.address.stateName} — {BUSINESS.address.pin}
          </InfoCard>
          <InfoCard icon={<Phone size={18} aria-hidden />} title="Phone">
            <a href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`} className="hover:text-ember">
              {BUSINESS.phone}
            </a>{" "}
            <span className="text-faint">(placeholder)</span>
          </InfoCard>
          <InfoCard icon={<MessageCircle size={18} aria-hidden />} title="WhatsApp">
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ember"
            >
              Message the wholesale desk
            </a>
          </InfoCard>
          <InfoCard icon={<Mail size={18} aria-hidden />} title="Email">
            <a href={`mailto:${BUSINESS.email}`} className="hover:text-ember">
              {BUSINESS.email}
            </a>
          </InfoCard>
          <InfoCard icon={<Clock size={18} aria-hidden />} title="Timings">
            {BUSINESS.timings}
          </InfoCard>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3.5 rounded-2xl border border-line-soft bg-charcoal p-4">
      <span className="mt-0.5 text-ember">{icon}</span>
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-muted">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-cream-dim">{children}</p>
      </div>
    </div>
  );
}
