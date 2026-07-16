"use client";

import Image from "next/image";
import { PlayCircle, ZoomIn } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

/** PDP gallery: thumbnails, hover-zoom main image, optional demo video slot. */
export function Gallery({ product }: { product: Product }) {
  const media: { kind: "image" | "video"; src: string }[] = [
    ...product.images.map((src) => ({ kind: "image" as const, src })),
    ...(product.videoPoster ? [{ kind: "video" as const, src: product.videoPoster }] : []),
  ];
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const current = media[index];

  return (
    <div className="space-y-3">
      <div
        className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-charcoal"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setOrigin(
            `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}% ${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`,
          );
        }}
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
      >
        {current.kind === "video" ? (
          product.videoUrl ? (
            <video
              src={product.videoUrl}
              poster={product.videoPoster}
              controls
              muted
              playsInline
              preload="none"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
              <PlayCircle size={48} className="text-muted" aria-hidden />
              <p className="text-sm text-muted">
                Demo video placeholder — the approved product video will appear here once uploaded
                via the admin panel.
              </p>
            </div>
          )
        ) : (
          <Image
            src={current.src}
            alt={`${product.name} — image ${index + 1}`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 45vw"
            className={cn(
              "object-cover transition-transform duration-150",
              zoom && "scale-[1.7]",
            )}
            style={zoom ? { transformOrigin: origin } : undefined}
          />
        )}
        {current.kind === "image" && (
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-night/75 px-2.5 py-1 text-[10px] font-bold text-cream-dim">
            <ZoomIn size={11} aria-hidden /> Hover to zoom
          </span>
        )}
      </div>

      <div className="flex gap-2.5" role="tablist" aria-label="Product media">
        {media.map((m, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={m.kind === "video" ? "Demo video" : `Image ${i + 1}`}
            onClick={() => setIndex(i)}
            className={cn(
              "relative h-16 w-16 overflow-hidden rounded-xl border",
              i === index ? "border-ember" : "border-line hover:border-muted",
            )}
          >
            <Image src={m.src} alt="" fill sizes="64px" className="object-cover" />
            {m.kind === "video" && (
              <span className="absolute inset-0 flex items-center justify-center bg-night/50">
                <PlayCircle size={20} className="text-cream" aria-hidden />
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
