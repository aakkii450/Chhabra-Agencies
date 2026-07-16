import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/data/blog";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog — Buying Guides, Safety & the Fireworks Trade",
  description:
    "Guides from three decades in the fireworks trade: Diwali buying guides, wholesale supply explained, family safety checklists and wedding fireworks planning.",
  path: "/blog",
});

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">From the Counter</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Buying guides, safety checklists and trade know-how from three decades of festival seasons.
      </p>

      <Link
        href={`/blog/${featured.slug}`}
        className="group mt-10 grid overflow-hidden rounded-3xl border border-line-soft bg-charcoal md:grid-cols-2"
      >
        <Image
          src={featured.image}
          alt={featured.title}
          width={960}
          height={540}
          className="h-full min-h-56 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <div className="flex flex-col justify-center p-7">
          <p className="text-xs font-bold uppercase tracking-wide text-gold">
            {formatDate(featured.publishedAt)} • {featured.readMinutes} min read
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold group-hover:text-ember">
            {featured.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{featured.excerpt}</p>
          <p className="mt-4 text-sm font-bold text-ember">Read article →</p>
        </div>
      </Link>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group overflow-hidden rounded-2xl border border-line-soft bg-charcoal"
          >
            <Image
              src={post.image}
              alt={post.title}
              width={640}
              height={360}
              className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-gold">
                {formatDate(post.publishedAt)} • {post.readMinutes} min
              </p>
              <h2 className="mt-1.5 font-display text-lg font-extrabold leading-snug group-hover:text-ember">
                {post.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
