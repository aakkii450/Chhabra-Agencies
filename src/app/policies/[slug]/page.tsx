import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POLICIES, getPolicy } from "@/lib/data/policies";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return POLICIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) return {};
  return pageMetadata({
    title: policy.title,
    description: policy.description,
    path: `/policies/${policy.slug}`,
  });
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{policy.title}</h1>
      <p className="mt-2 text-xs text-muted">Last updated: {formatDate(policy.updated)}</p>
      <p className="mt-4 rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-xs leading-relaxed text-warning">
        Placeholder legal text — drafted as a sensible default for an Indian fireworks trading
        business. Chhabra Agencies must obtain professional legal review before launch.
      </p>

      <div className="mt-8 space-y-8">
        {policy.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-lg font-bold text-gold">{section.heading}</h2>
            <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-cream-dim">
              {section.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <nav aria-label="Other policies" className="mt-12 border-t border-line-soft pt-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-muted">All policies</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {POLICIES.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/policies/${p.slug}`}
                className={p.slug === policy.slug ? "font-bold text-ember" : "text-cream-dim hover:text-ember"}
              >
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
