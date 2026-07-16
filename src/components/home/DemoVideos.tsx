"use client";

import Image from "next/image";
import Link from "next/link";
import { PlayCircle, VolumeX } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/misc";
import type { Product } from "@/lib/types";

/**
 * Product demo video section. Videos stay muted until the visitor activates
 * them, load lazily, use poster images and link to the product page. Real
 * video URLs are configured per-product via the admin panel / Cloudinary.
 */
export function DemoVideos({ products }: { products: Product[] }) {
  const [active, setActive] = useState<string | null>(null);

  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionHeading
        eyebrow="See before you buy"
        title="Product Demo Videos"
        subtitle="Watch approved demonstrations of popular pieces. Videos are muted until you press play."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.slice(0, 6).map((product) => {
          const playing = active === product.id;
          return (
            <figure
              key={product.id}
              className="overflow-hidden rounded-2xl border border-line-soft bg-charcoal"
            >
              <div className="relative aspect-video">
                {playing && product.videoUrl ? (
                  <video
                    src={product.videoUrl}
                    poster={product.videoPoster}
                    controls
                    muted
                    playsInline
                    preload="none"
                    className="h-full w-full object-cover"
                  >
                    Your browser does not support embedded videos.
                  </video>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActive(product.id)}
                    className="group relative block h-full w-full"
                    aria-label={`Play demo video for ${product.name}`}
                  >
                    <Image
                      src={product.videoPoster ?? product.images[0]}
                      alt=""
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-night/40 transition-colors group-hover:bg-night/25">
                      <PlayCircle size={52} className="text-cream drop-shadow" aria-hidden />
                    </span>
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-night/80 px-2 py-1 text-[10px] font-bold text-cream-dim">
                      <VolumeX size={11} aria-hidden /> Muted preview
                    </span>
                    {!product.videoUrl && (
                      <span className="absolute bottom-2.5 left-2.5 rounded-full bg-night/80 px-2 py-1 text-[10px] font-bold text-warning">
                        Video placeholder — upload via admin
                      </span>
                    )}
                  </button>
                )}
              </div>
              <figcaption className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <Link
                    href={`/product/${product.slug}`}
                    className="block truncate text-sm font-bold hover:text-ember"
                  >
                    {product.name}
                  </Link>
                  <p className="text-[11px] text-muted">SKU {product.sku}</p>
                </div>
                <Link
                  href={`/product/${product.slug}`}
                  className="shrink-0 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-cream-dim hover:border-ember hover:text-ember"
                >
                  View product
                </Link>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-faint">
        Safety note: demonstrations are performed by trained adults in controlled open areas.
        Always follow the product instructions and our{" "}
        <Link href="/safety" className="text-ember hover:underline">
          Safety Guide
        </Link>
        .
      </p>
    </section>
  );
}
