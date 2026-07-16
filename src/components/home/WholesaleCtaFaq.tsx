import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Accordion, SectionHeading } from "@/components/ui/misc";
import { FAQS } from "@/lib/data/content";
import { JsonLd, faqJsonLd } from "@/lib/seo";
import { WhatsAppCtaButton } from "@/components/home/WhatsAppCtaButton";

/* --------------------- 15. Wholesale call to action ---------------- */

export function WholesaleCTA() {
  return (
    <section className="relative overflow-hidden border-y border-line-soft">
      <div className="glow-ember absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-4xl px-4 py-20 text-center">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
          Looking for Reliable Wholesale{" "}
          <span className="text-gradient-fire">Fireworks Supply?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Join wholesalers and distributors who have sourced from Gadarpur since 1990. Verified
          pricing, honest stock positions, GST invoicing and dispatch through approved
          transporters.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg" href="/wholesale/register">
            Create Wholesale Account
          </Button>
          <Button size="lg" variant="secondary" href="/contact?topic=callback">
            Request a Callback
          </Button>
          <WhatsAppCtaButton />
        </div>
      </div>
    </section>
  );
}

/* --------------------------- 16. Help & FAQ ------------------------ */

export function FaqSection() {
  const featured = FAQS.slice(0, 8);
  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <JsonLd data={faqJsonLd(featured)} />
      <SectionHeading
        center
        eyebrow="Help centre"
        title="Frequently Asked Questions"
        subtitle="Wholesale registration, payments, pickup, freight, cancellations and more."
      />
      <Accordion
        items={featured.map((f) => ({ id: f.id, title: f.question, content: f.answer }))}
      />
      <p className="mt-6 text-center text-sm text-muted">
        More questions?{" "}
        <Link href="/faq" className="font-semibold text-ember hover:underline">
          Browse the full FAQ
        </Link>{" "}
        or{" "}
        <Link href="/help" className="font-semibold text-ember hover:underline">
          visit the Help Centre
        </Link>
        .
      </p>
    </section>
  );
}
