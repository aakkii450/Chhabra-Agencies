import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPost } from "@/lib/data/blog";
import { formatDate } from "@/lib/utils";
import { JsonLd, blogJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/Button";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
}

export default async function BlogArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <JsonLd data={blogJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
        <Link href="/blog" className="hover:text-ember">← All articles</Link>
      </nav>
      <p className="text-xs font-bold uppercase tracking-wide text-gold">
        {formatDate(post.publishedAt)} • {post.readMinutes} min read • {post.tags.join(", ")}
      </p>
      <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
        {post.title}
      </h1>
      <Image
        src={post.image}
        alt={post.title}
        width={960}
        height={540}
        priority
        className="mt-7 w-full rounded-2xl border border-line-soft object-cover"
      />
      <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-cream-dim">
        {post.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      <p className="mt-8 border-t border-line-soft pt-5 text-sm text-muted">
        — {post.author}, Gadarpur
      </p>

      <div className="mt-10 rounded-2xl border border-gold/25 bg-charcoal p-6 text-center">
        <h2 className="font-display text-lg font-extrabold">Season coming up?</h2>
        <p className="mt-1.5 text-sm text-muted">
          Browse the range or talk to the wholesale desk — advance bookings get the best selection.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Button href="/products" size="sm">Browse products</Button>
          <Button href="/wholesale" size="sm" variant="outline">Wholesale</Button>
        </div>
      </div>

      {others.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 font-display text-xl font-extrabold">More articles</h2>
          <ul className="space-y-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="text-sm font-semibold text-ember hover:underline">
                  {p.title}
                </Link>
                <span className="ml-2 text-xs text-muted">{formatDate(p.publishedAt)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
