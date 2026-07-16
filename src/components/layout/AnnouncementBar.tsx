"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ANNOUNCEMENTS } from "@/lib/data/content";

/** Rotating announcement bar — pauses for users who prefer reduced motion. */
export function AnnouncementBar() {
  const messages = ANNOUNCEMENTS.filter((a) => a.active);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), 4500);
    return () => clearInterval(timer);
  }, [messages.length]);

  const current = messages[index];
  if (!current) return null;

  const content = (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden className="h-1 w-1 rounded-full bg-gold" />
      {current.message}
    </span>
  );

  return (
    <div
      className="bg-gradient-to-r from-ember-deep via-flame to-ember-deep text-center text-[12px] font-semibold text-cream"
      role="status"
      aria-live="polite"
    >
      <div className="mx-auto flex h-8 max-w-7xl items-center justify-center px-4">
        {current.href ? (
          <Link href={current.href} className="hover:underline underline-offset-2">
            {content}
          </Link>
        ) : (
          content
        )}
      </div>
    </div>
  );
}
