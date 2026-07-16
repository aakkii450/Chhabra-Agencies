"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Clock, Search, TrendingUp } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { PRODUCTS } from "@/lib/data/products";
import { CATEGORIES } from "@/lib/data/categories";
import { POPULAR_SEARCHES, searchProducts } from "@/lib/search";
import { STORAGE_KEYS } from "@/lib/constants";
import { cn, formatINR } from "@/lib/utils";

export function SearchBox({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Recent searches load lazily on focus (avoids setState-in-effect and
  // keeps SSR markup identical to the first client render).
  const loadRecent = useCallback(() => {
    try {
      setRecent(JSON.parse(localStorage.getItem(STORAGE_KEYS.recentSearches) ?? "[]"));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const remember = useCallback((q: string) => {
    setRecent((prev) => {
      const next = [q, ...prev.filter((r) => r !== q)].slice(0, 6);
      try {
        localStorage.setItem(STORAGE_KEYS.recentSearches, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const submit = useCallback(
    (q: string) => {
      const trimmed = q.trim();
      if (!trimmed) return;
      remember(trimmed);
      setOpen(false);
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    },
    [router, remember],
  );

  const results = query.trim() ? searchProducts(PRODUCTS, query, 5) : [];
  const categoryHits = query.trim()
    ? CATEGORIES.filter((c) =>
        `${c.name} ${c.subcategories.map((s) => s.name).join(" ")}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      ).slice(0, 3)
    : [];

  return (
    <div ref={wrapRef} className={cn("relative", compact ? "w-full" : "w-full max-w-xl")}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          submit(query);
        }}
      >
        <label htmlFor="site-search" className="sr-only">
          Search fireworks, categories and combos
        </label>
        <div className="flex items-center gap-2 rounded-full border border-line bg-charcoal px-4 py-2.5 focus-within:border-ember">
          <Search size={16} className="shrink-0 text-muted" aria-hidden />
          <input
            id="site-search"
            type="search"
            autoComplete="off"
            placeholder="Search anar, sky shots, gift boxes…"
            className="w-full bg-transparent text-sm text-cream placeholder:text-faint focus:outline-none"
            value={query}
            onFocus={() => {
              loadRecent();
              setOpen(true);
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
          />
        </div>
      </form>

      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-line bg-night-soft shadow-card">
          {query.trim() === "" ? (
            <div className="grid gap-4 p-4 sm:grid-cols-2">
              {recent.length > 0 && (
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted">
                    <Clock size={12} aria-hidden /> Recent searches
                  </p>
                  <ul className="space-y-1">
                    {recent.map((r) => (
                      <li key={r}>
                        <button
                          type="button"
                          className="text-sm text-cream-dim hover:text-ember"
                          onClick={() => submit(r)}
                        >
                          {r}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted">
                  <TrendingUp size={12} aria-hidden /> Popular searches
                </p>
                <ul className="space-y-1">
                  {POPULAR_SEARCHES.map((p) => (
                    <li key={p}>
                      <button
                        type="button"
                        className="text-sm text-cream-dim hover:text-ember"
                        onClick={() => submit(p)}
                      >
                        {p}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="p-2">
              {categoryHits.length > 0 && (
                <div className="border-b border-line-soft px-3 py-2">
                  {categoryHits.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/category/${c.slug}`}
                      onClick={() => setOpen(false)}
                      className="mr-2 inline-flex rounded-full border border-line px-3 py-1 text-xs text-cream-dim hover:border-ember hover:text-ember"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              )}
              {results.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-muted">
                  No matches for “{query}”. Try “anar”, “chakkar” or “gift box”.
                </p>
              ) : (
                <ul>
                  {results.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/product/${p.slug}`}
                        onClick={() => {
                          remember(query.trim());
                          setOpen(false);
                        }}
                        className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-ash"
                      >
                        <Image
                          src={p.images[0]}
                          alt=""
                          width={40}
                          height={40}
                          className="h-10 w-10 rounded-lg border border-line object-cover"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{p.name}</span>
                          <span className="block text-xs text-muted">
                            {p.categorySlug.replace(/-/g, " ")}
                          </span>
                        </span>
                        <span className="text-sm font-bold text-gold">
                          {formatINR(p.retailPrice)}
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li className="border-t border-line-soft">
                    <button
                      type="button"
                      onClick={() => submit(query)}
                      className="w-full px-3 py-2.5 text-center text-sm font-semibold text-ember hover:bg-ash"
                    >
                      See all results for “{query}”
                    </button>
                  </li>
                </ul>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
