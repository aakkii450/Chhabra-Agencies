"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_BANNERS } from "@/lib/data/content";
import { Button } from "@/components/ui/Button";
import { diwaliBooking } from "@/lib/whatsapp";
import { useStore } from "@/store/StoreProvider";
import { cn } from "@/lib/utils";

export function HeroSlider() {
  const banners = HERO_BANNERS.filter((b) => b.active);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { location } = useStore();
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused || reduced.current) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % banners.length), 6500);
    return () => clearInterval(t);
  }, [paused, banners.length]);

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + banners.length) % banners.length),
    [banners.length],
  );

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured promotions"
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {banners.map((banner, i) => (
          <div
            key={banner.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${banners.length}: ${banner.headline}`}
            aria-hidden={i !== index}
            className="relative min-h-[440px] w-full shrink-0 sm:min-h-[520px]"
          >
            <Image
              src={banner.image}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-night via-night/70 to-night/20" />
            <div className="glow-ember absolute inset-0" aria-hidden />
            <div className="relative mx-auto flex h-full min-h-[440px] max-w-7xl flex-col justify-center px-6 py-16 sm:min-h-[520px] lg:px-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-gold">
                {banner.theme === "wholesale" && "For Wholesalers & Distributors"}
                {banner.theme === "celebration" && "Retail • Festive • Events"}
                {banner.theme === "sourcing" && "Sourcing You Can Verify"}
                {banner.theme === "diwali" && "Season 2026"}
              </p>
              <h1 className="max-w-2xl font-display text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">
                {banner.headline.split(". ").map((part, j, arr) => (
                  <span key={j} className={j === arr.length - 1 && arr.length > 1 ? "text-gradient-fire" : undefined}>
                    {part}
                    {j < arr.length - 1 ? ". " : ""}
                  </span>
                ))}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-cream-dim sm:text-lg">
                {banner.supporting}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {banner.secondaryCta.href === "#whatsapp-diwali" ? (
                  <>
                    <Button size="lg" href={banner.primaryCta.href}>
                      {banner.primaryCta.label}
                    </Button>
                    <Button size="lg" variant="whatsapp" href={diwaliBooking(location)} external>
                      {banner.secondaryCta.label}
                    </Button>
                  </>
                ) : (
                  <>
                    <Button size="lg" href={banner.primaryCta.href}>
                      {banner.primaryCta.label}
                    </Button>
                    <Button size="lg" variant="secondary" href={banner.secondaryCta.href}>
                      {banner.secondaryCta.label}
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-night/70 text-cream backdrop-blur hover:border-ember sm:flex"
      >
        <ChevronLeft size={18} aria-hidden />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-night/70 text-cream backdrop-blur hover:border-ember sm:flex"
      >
        <ChevronRight size={18} aria-hidden />
      </button>
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        {banners.map((b, i) => (
          <button
            key={b.id}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === index ? "w-7 bg-ember" : "w-3 bg-line hover:bg-muted",
            )}
          />
        ))}
      </div>
    </section>
  );
}
