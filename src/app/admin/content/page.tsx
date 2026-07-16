import { ANNOUNCEMENTS, BUDGET_RANGES, HERO_BANNERS, TESTIMONIALS } from "@/lib/data/content";
import { COLLECTIONS } from "@/lib/data/collections";
import { BLOG_POSTS } from "@/lib/data/blog";
import { FAQS } from "@/lib/data/content";
import { Badge } from "@/components/ui/misc";

export default function AdminContent() {
  return (
    <div className="space-y-6">
      <p className="rounded-2xl border border-line-soft bg-charcoal px-4 py-3 text-xs leading-relaxed text-muted">
        Content manager: homepage banners, announcement bars, featured collections, budget bands,
        Diwali campaigns, blogs, FAQs, safety content, policies, testimonials and promotional
        popups. In this demo the content lives in seed files (src/lib/data); with the database
        connected, each block below becomes editable and versioned (see db/schema.sql →
        content_blocks).
      </p>

      <Section title={`Hero banners (${HERO_BANNERS.length})`}>
        {HERO_BANNERS.map((b) => (
          <Row key={b.id} title={b.headline} detail={b.supporting} badge={b.active ? "Active" : "Off"} />
        ))}
      </Section>

      <Section title={`Announcement bar messages (${ANNOUNCEMENTS.length})`}>
        {ANNOUNCEMENTS.map((a) => (
          <Row key={a.id} title={a.message} detail={a.href ?? "No link"} badge={a.active ? "Active" : "Off"} />
        ))}
      </Section>

      <Section title={`Budget bands (${BUDGET_RANGES.length}) — editable ranges`}>
        {BUDGET_RANGES.map((b) => (
          <Row key={b.id} title={b.label} detail={b.description} badge="Editable" />
        ))}
      </Section>

      <Section title={`Collections (${COLLECTIONS.length})`}>
        {COLLECTIONS.map((c) => (
          <Row key={c.slug} title={c.name} detail={c.description} badge={c.featuredOnHome ? "On homepage" : "Menu"} />
        ))}
      </Section>

      <Section title={`Blog posts (${BLOG_POSTS.length})`}>
        {BLOG_POSTS.map((p) => (
          <Row key={p.slug} title={p.title} detail={`${p.publishedAt} • ${p.readMinutes} min read`} badge="Published" />
        ))}
      </Section>

      <Section title={`FAQs (${FAQS.length})`}>
        {FAQS.slice(0, 6).map((f) => (
          <Row key={f.id} title={f.question} detail={f.topic} badge="Live" />
        ))}
      </Section>

      <Section title={`Testimonials (${TESTIMONIALS.length}) — all placeholders`}>
        {TESTIMONIALS.map((t) => (
          <Row key={t.id} title={t.authorLabel} detail={t.quote.slice(0, 90) + "…"} badge="Placeholder" />
        ))}
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line-soft bg-charcoal p-5">
      <h2 className="mb-3 font-display text-base font-bold">{title}</h2>
      <div className="divide-y divide-line-soft">{children}</div>
    </section>
  );
}

function Row({ title, detail, badge }: { title: string; detail: string; badge: string }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">{title}</p>
        <p className="truncate text-xs text-muted">{detail}</p>
      </div>
      <Badge kind="neutral">{badge}</Badge>
    </div>
  );
}
