"use client";

import Link from "next/link";
import { ChevronDown, PackageOpen, Star } from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ---------------------------- Badge ------------------------------- */

const badgeStyles: Record<string, string> = {
  new: "bg-success/15 text-success border-success/40",
  popular: "bg-ember/15 text-ember border-ember/40",
  "best-seller": "bg-gold/15 text-gold border-gold/40",
  "low-noise": "bg-[#5aa9e6]/15 text-[#8ec5f0] border-[#5aa9e6]/40",
  premium: "bg-[#c77dff]/15 text-[#d9a7ff] border-[#c77dff]/40",
  clearance: "bg-flame/15 text-[#ff8f92] border-flame/40",
  "wholesale-only": "bg-cream/10 text-cream-dim border-cream/25",
  neutral: "bg-ash text-muted border-line",
};

const badgeLabels: Record<string, string> = {
  new: "New",
  popular: "Popular",
  "best-seller": "Best Seller",
  "low-noise": "Low Noise",
  premium: "Premium",
  clearance: "Clearance",
  "wholesale-only": "Wholesale Only",
};

export function Badge({
  kind = "neutral",
  children,
  className,
}: {
  kind?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
        badgeStyles[kind] ?? badgeStyles.neutral,
        className,
      )}
    >
      {children ?? badgeLabels[kind] ?? kind}
    </span>
  );
}

/* ------------------------ Section heading ------------------------- */

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  center,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  center?: boolean;
}) {
  return (
    <div
      className={cn(
        "mb-7 flex flex-wrap items-end justify-between gap-4",
        center && "flex-col items-center text-center",
      )}
    >
      <div className={cn("max-w-2xl", center && "mx-auto")}>
        {eyebrow && (
          <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.2em] text-ember">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

/* ----------------------------- Rating ----------------------------- */

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span
      className="inline-flex items-center gap-1 text-xs text-gold"
      aria-label={`Rated ${value} out of 5${count ? ` from ${count} reviews` : ""}`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={12}
          aria-hidden
          className={i <= Math.round(value) ? "fill-gold text-gold" : "text-line"}
        />
      ))}
      {count !== undefined && <span className="ml-1 text-muted">({count})</span>}
    </span>
  );
}

/* --------------------------- Accordion ---------------------------- */

export function Accordion({
  items,
}: {
  items: { id: string; title: string; content: ReactNode }[];
}) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  return (
    <div className="divide-y divide-line-soft rounded-2xl border border-line-soft bg-charcoal">
      {items.map((item) => {
        const expanded = open === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpen(expanded ? null : item.id)}
              aria-expanded={expanded}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold hover:text-ember"
            >
              {item.title}
              <ChevronDown
                size={16}
                aria-hidden
                className={cn("shrink-0 transition-transform", expanded && "rotate-180")}
              />
            </button>
            {expanded && (
              <div className="px-5 pb-5 text-sm leading-relaxed text-muted">{item.content}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* --------------------------- Empty state -------------------------- */

export function EmptyState({
  title,
  detail,
  action,
}: {
  title: string;
  detail?: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line px-6 py-16 text-center">
      <PackageOpen size={40} className="mb-4 text-faint" aria-hidden />
      <h3 className="font-display text-lg font-bold">{title}</h3>
      {detail && <p className="mt-2 max-w-sm text-sm text-muted">{detail}</p>}
      {action && (
        <Link
          href={action.href}
          className="mt-5 rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-night hover:bg-gold"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}

/* ----------------------------- Price ------------------------------ */

export function PriceBlock({
  mrp,
  price,
  suffix,
  size = "md",
  wholesaleHint,
}: {
  mrp: number;
  price: number;
  suffix?: string;
  size?: "sm" | "md" | "lg";
  wholesaleHint?: string | null;
}) {
  const pct = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  return (
    <div className="space-y-0.5">
      <div className="flex flex-wrap items-baseline gap-x-2">
        <span
          className={cn(
            "font-display font-extrabold text-cream",
            size === "sm" && "text-sm",
            size === "md" && "text-lg",
            size === "lg" && "text-3xl",
          )}
        >
          ₹{price.toLocaleString("en-IN")}
        </span>
        {pct > 0 && (
          <>
            <span className={cn("text-muted line-through", size === "lg" ? "text-base" : "text-xs")}>
              ₹{mrp.toLocaleString("en-IN")}
            </span>
            <span className={cn("font-bold text-success", size === "lg" ? "text-sm" : "text-[11px]")}>
              {pct}% off
            </span>
          </>
        )}
        {suffix && <span className="text-[11px] text-faint">{suffix}</span>}
      </div>
      {wholesaleHint && <p className="text-[11px] font-medium text-gold">{wholesaleHint}</p>}
    </div>
  );
}

/* --------------------------- Quantity ------------------------------ */

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 9999,
  label = "Quantity",
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  label?: string;
}) {
  return (
    <div
      className="inline-flex items-center rounded-full border border-line bg-charcoal"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        className="px-3 py-1.5 text-lg leading-none text-muted hover:text-cream disabled:opacity-30"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        −
      </button>
      <input
        type="number"
        inputMode="numeric"
        aria-label={label}
        className="w-12 bg-transparent text-center text-sm font-semibold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        value={value}
        min={min}
        max={max}
        onChange={(e) => {
          const v = parseInt(e.target.value, 10);
          if (!Number.isNaN(v)) onChange(Math.min(max, Math.max(min, v)));
        }}
      />
      <button
        type="button"
        aria-label="Increase quantity"
        className="px-3 py-1.5 text-lg leading-none text-muted hover:text-cream disabled:opacity-30"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  );
}

/* ---------------------------- Stock pill --------------------------- */

export function StockPill({ stock, low }: { stock: number; low: number }) {
  if (stock === 0) {
    return <span className="text-[11px] font-bold text-danger">Out of stock</span>;
  }
  if (stock <= low) {
    return <span className="text-[11px] font-bold text-warning">Only {stock} left</span>;
  }
  return <span className="text-[11px] font-bold text-success">In stock</span>;
}
