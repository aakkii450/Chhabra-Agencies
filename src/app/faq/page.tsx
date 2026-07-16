import type { Metadata } from "next";
import { Accordion } from "@/components/ui/misc";
import { FAQS } from "@/lib/data/content";
import { JsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ — Wholesale, Payments, Pickup, Freight & Safety",
  description:
    "Answers on wholesale registration, minimum order quantities, GST invoices, pickup from Gadarpur, freight and transport terms, cancellations and fireworks safety.",
  path: "/faq",
});

export default function FaqPage() {
  const topics = [...new Set(FAQS.map((f) => f.topic))];
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <JsonLd data={faqJsonLd(FAQS)} />
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Frequently Asked Questions</h1>
      <p className="mt-2 text-sm text-muted">
        Everything buyers ask us before the season — grouped by topic.
      </p>
      <div className="mt-10 space-y-10">
        {topics.map((topic) => (
          <section key={topic}>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold">{topic}</h2>
            <Accordion
              items={FAQS.filter((f) => f.topic === topic).map((f) => ({
                id: f.id,
                title: f.question,
                content: f.answer,
              }))}
            />
          </section>
        ))}
      </div>
    </div>
  );
}
