import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { CATEGORIES } from "@/lib/data/categories";
import { COLLECTIONS } from "@/lib/data/collections";
import { PRODUCTS } from "@/lib/data/products";
import { BLOG_POSTS } from "@/lib/data/blog";
import { POLICIES } from "@/lib/data/policies";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (path: string) => `${SITE.url}${path}`;

  const staticPages = [
    "", "/products", "/wholesale", "/wholesale/register", "/about", "/contact",
    "/store-location", "/help", "/faq", "/safety", "/track-order", "/blog",
    "/diwali-booking", "/wedding-fireworks", "/corporate-orders", "/quote",
  ].map((path) => ({
    url: url(path || "/"),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  return [
    ...staticPages,
    ...CATEGORIES.map((c) => ({
      url: url(`/category/${c.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...COLLECTIONS.map((c) => ({
      url: url(`/collections/${c.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...PRODUCTS.map((p) => ({
      url: url(`/product/${p.slug}`),
      lastModified: new Date(p.createdAt),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...BLOG_POSTS.map((b) => ({
      url: url(`/blog/${b.slug}`),
      lastModified: new Date(b.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...POLICIES.map((p) => ({
      url: url(`/policies/${p.slug}`),
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
