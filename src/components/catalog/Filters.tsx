"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { BRANDS } from "@/lib/data/brands";
import { ALL_COLOURS, ALL_OCCASIONS, SORT_OPTIONS } from "@/lib/catalog";
import type { Subcategory } from "@/lib/types";
import { cn } from "@/lib/utils";

const NOISE_OPTIONS = [
  { value: "silent", label: "Silent" },
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "very-high", label: "Very high" },
];

const PACK_OPTIONS = [
  { value: "unit", label: "Single unit" },
  { value: "packet", label: "Packet" },
  { value: "box", label: "Box" },
  { value: "carton", label: "Carton" },
];

const SHOT_OPTIONS = [
  { value: "30", label: "30+ shots" },
  { value: "60", label: "60+ shots" },
  { value: "100", label: "100+ shots" },
];

export function useFilterNav() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const setParam = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(params.toString());
      if (value === null || value === "") next.delete(key);
      else next.set(key, value);
      router.push(`${pathname}?${next.toString()}`, { scroll: false });
    },
    [router, pathname, params],
  );

  const toggleCsv = useCallback(
    (key: string, value: string) => {
      const current = params.get(key)?.split(",").filter(Boolean) ?? [];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      setParam(key, next.length ? next.join(",") : null);
    },
    [params, setParam],
  );

  return { params, setParam, toggleCsv, pathname, router };
}

export function SortSelect() {
  const { params, setParam } = useFilterNav();
  return (
    <label className="flex items-center gap-2 text-xs text-muted">
      <span className="hidden sm:inline">Sort by</span>
      <select
        aria-label="Sort products"
        value={params.get("sort") ?? "featured"}
        onChange={(e) => setParam("sort", e.target.value === "featured" ? null : e.target.value)}
        className="rounded-full border border-line bg-charcoal px-3.5 py-2 text-xs font-semibold text-cream focus:border-ember focus:outline-none"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function FilterSidebar({ subcategories }: { subcategories?: Subcategory[] }) {
  const { params, setParam, toggleCsv, pathname, router } = useFilterNav();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeCount = ["sub", "brand", "min", "max", "occ", "noise", "shots", "colour", "pack", "stock", "new", "best", "lownoise", "wholesale"]
    .filter((k) => params.has(k)).length;

  const body = (
    <div className="space-y-6">
      {activeCount > 0 && (
        <button
          type="button"
          onClick={() => router.push(pathname, { scroll: false })}
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-cream-dim hover:border-flame hover:text-flame"
        >
          <X size={12} aria-hidden /> Clear all filters ({activeCount})
        </button>
      )}

      {subcategories && subcategories.length > 0 && (
        <FilterGroup title="Subcategory">
          {subcategories.map((sub) => (
            <Check
              key={sub.slug}
              label={sub.name}
              checked={params.get("sub") === sub.slug}
              onChange={() =>
                setParam("sub", params.get("sub") === sub.slug ? null : sub.slug)
              }
            />
          ))}
        </FilterGroup>
      )}

      <FilterGroup title="Quick filters">
        <Check label="In stock only" checked={params.get("stock") === "1"} onChange={() => setParam("stock", params.get("stock") === "1" ? null : "1")} />
        <Check label="New arrivals" checked={params.get("new") === "1"} onChange={() => setParam("new", params.get("new") === "1" ? null : "1")} />
        <Check label="Best sellers" checked={params.get("best") === "1"} onChange={() => setParam("best", params.get("best") === "1" ? null : "1")} />
        <Check label="Low-noise products" checked={params.get("lownoise") === "1"} onChange={() => setParam("lownoise", params.get("lownoise") === "1" ? null : "1")} />
        <Check label="Wholesale-only items" checked={params.get("wholesale") === "1"} onChange={() => setParam("wholesale", params.get("wholesale") === "1" ? null : "1")} />
      </FilterGroup>

      <FilterGroup title="Price (₹, retail)">
        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="f-min">Minimum price</label>
          <input
            id="f-min"
            type="number"
            inputMode="numeric"
            placeholder="Min"
            defaultValue={params.get("min") ?? ""}
            onBlur={(e) => setParam("min", e.target.value || null)}
            className="w-full rounded-lg border border-line bg-charcoal px-3 py-1.5 text-xs"
          />
          <span className="text-muted">–</span>
          <label className="sr-only" htmlFor="f-max">Maximum price</label>
          <input
            id="f-max"
            type="number"
            inputMode="numeric"
            placeholder="Max"
            defaultValue={params.get("max") ?? ""}
            onBlur={(e) => setParam("max", e.target.value || null)}
            className="w-full rounded-lg border border-line bg-charcoal px-3 py-1.5 text-xs"
          />
        </div>
        <p className="text-[10px] text-faint">Wholesale slab prices appear after wholesale login.</p>
      </FilterGroup>

      <FilterGroup title="Brand">
        {BRANDS.map((b) => (
          <Check
            key={b.slug}
            label={b.name}
            checked={params.get("brand")?.split(",").includes(b.slug) ?? false}
            onChange={() => toggleCsv("brand", b.slug)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Occasion">
        {ALL_OCCASIONS.map((o) => (
          <Check
            key={o}
            label={o.replace(/-/g, " ")}
            checked={params.get("occ")?.split(",").includes(o) ?? false}
            onChange={() => toggleCsv("occ", o)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Noise level">
        {NOISE_OPTIONS.map((o) => (
          <Check
            key={o.value}
            label={o.label}
            checked={params.get("noise")?.split(",").includes(o.value) ?? false}
            onChange={() => toggleCsv("noise", o.value)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Shot count">
        {SHOT_OPTIONS.map((o) => (
          <Check
            key={o.value}
            label={o.label}
            checked={params.get("shots") === o.value}
            onChange={() => setParam("shots", params.get("shots") === o.value ? null : o.value)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Colour effect">
        <div className="flex flex-wrap gap-1.5">
          {ALL_COLOURS.map((c) => {
            const active = params.get("colour")?.split(",").includes(c) ?? false;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => toggleCsv("colour", c)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-semibold",
                  active
                    ? "border-ember bg-ember/15 text-ember"
                    : "border-line text-muted hover:border-muted",
                )}
              >
                {c}
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Pack size">
        {PACK_OPTIONS.map((o) => (
          <Check
            key={o.value}
            label={o.label}
            checked={params.get("pack")?.split(",").includes(o.value) ?? false}
            onChange={() => toggleCsv("pack", o.value)}
          />
        ))}
      </FilterGroup>
    </div>
  );

  return (
    <>
      {/* Mobile trigger */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-bold lg:hidden"
      >
        <SlidersHorizontal size={14} aria-hidden />
        Filters{activeCount > 0 && ` (${activeCount})`}
      </button>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-100 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button
            type="button"
            aria-label="Close filters"
            className="absolute inset-0 bg-night/80"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-80 max-w-[85vw] overflow-y-auto bg-night-soft p-5 shadow-card">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close"
                className="rounded-full p-1.5 text-muted hover:bg-ash"
              >
                <X size={18} aria-hidden />
              </button>
            </div>
            {body}
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 lg:block" aria-label="Product filters">
        {body}
      </aside>
    </>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-line-soft pt-4 first:border-t-0 first:pt-0">
      <legend className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-gold">
        {title}
      </legend>
      <div className="space-y-2">{children}</div>
    </fieldset>
  );
}

function Check({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-cream-dim hover:text-cream">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded border-line bg-charcoal accent-[#ff7a1a]"
      />
      <span className="capitalize">{label}</span>
    </label>
  );
}
