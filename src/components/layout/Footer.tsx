import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, SOCIAL_LINKS } from "@/lib/constants";
import { FOOTER_LINKS } from "@/lib/nav";
import { NewsletterForm } from "@/components/layout/NewsletterForm";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line-soft bg-night-soft">
      {/* Newsletter band */}
      <div className="border-b border-line-soft">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-10 lg:flex-row lg:justify-between">
          <div className="text-center lg:text-left">
            <h2 className="font-display text-xl font-extrabold">
              Season updates, price lists & booking alerts
            </h2>
            <p className="mt-1 text-sm text-muted">
              One useful message per season — Diwali deadlines, new stock and wholesale offers.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      {/* Link columns */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-1">
          <Image src="/logo.svg" alt="Chhabra Agencies" width={176} height={38} />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Wholesale and retail fireworks from Gadarpur, Uttarakhand since 1990. Direct Sivakasi
            sourcing, licensed storage and dependable seasonal supply.
          </p>
          <ul className="mt-5 space-y-2.5 text-sm text-cream-dim">
            <li className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0 text-ember" aria-hidden />
              <span>
                {BUSINESS.address.line1}, {BUSINESS.address.district}, {BUSINESS.address.stateName}{" "}
                {BUSINESS.address.pin}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="shrink-0 text-ember" aria-hidden />
              <a href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`} className="hover:text-ember">
                {BUSINESS.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={15} className="shrink-0 text-[#37d06a]" aria-hidden />
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ember"
              >
                WhatsApp us
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="shrink-0 text-ember" aria-hidden />
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-ember">
                {BUSINESS.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={15} className="mt-0.5 shrink-0 text-ember" aria-hidden />
              <span>{BUSINESS.timings}</span>
            </li>
          </ul>
        </div>

        <FooterColumn title="Shop" links={FOOTER_LINKS.shop} />
        <FooterColumn title="Wholesale" links={FOOTER_LINKS.wholesale} />
        <FooterColumn title="Help" links={FOOTER_LINKS.help} />
        <FooterColumn title="Account" links={FOOTER_LINKS.account} />
      </div>

      {/* Policies + legal strip */}
      <div className="border-t border-line-soft">
        <div className="mx-auto max-w-7xl space-y-4 px-4 py-6">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
            {FOOTER_LINKS.policies.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-ember">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-xs leading-relaxed text-faint">
            Fireworks are regulated products. Sale, delivery and use are subject to local laws,
            licence conditions and seasonal directions of authorities. We do not promise delivery
            in areas where dispatch is not legally serviceable. All demo products, prices and
            reviews on this preview site are placeholders. {BUSINESS.licenceNote}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted">
              © {new Date().getFullYear()} {BUSINESS.name}, Gadarpur, Uttarakhand. All rights
              reserved.
            </p>
            <ul className="flex gap-4 text-xs text-muted">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ember"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold">{title}</h3>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-cream-dim hover:text-ember">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
