"use client";

import { useState } from "react";
import type { Product, Review } from "@/lib/types";
import { brandName } from "@/lib/data/brands";
import { summarise } from "@/lib/serviceability";
import { useStore } from "@/store/StoreProvider";
import { Rating } from "@/components/ui/misc";
import { cn, formatDate } from "@/lib/utils";

const TABS = ["Description", "Effect Details", "Technical", "Safety", "Delivery & Pickup", "Reviews"] as const;

const NOISE_LABELS: Record<string, string> = {
  silent: "Silent",
  low: "Low",
  medium: "Medium",
  high: "High",
  "very-high": "Very high",
};

export function InfoTabs({ product, reviews }: { product: Product; reviews: Review[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Description");
  const { location } = useStore();
  const service = summarise(location);

  return (
    <section className="mt-12" aria-label="Product information">
      <div role="tablist" aria-label="Product information tabs" className="scrollbar-slim flex gap-1 overflow-x-auto border-b border-line">
        {TABS.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={cn(
              "shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
              tab === t
                ? "border-ember text-ember"
                : "border-transparent text-muted hover:text-cream",
            )}
          >
            {t}
            {t === "Reviews" && ` (${reviews.length})`}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="py-7">
        {tab === "Description" && (
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-cream-dim">
            <p>{product.description}</p>
            <p className="text-xs text-faint">
              Note: this is a demo placeholder listing. Final specifications and images will be
              supplied by Chhabra Agencies before launch.
            </p>
          </div>
        )}

        {tab === "Effect Details" && (
          <SpecTable
            rows={[
              ["Colours", product.effects.colours.length ? product.effects.colours.join(", ") : "—"],
              ["Effect type", product.effects.effectType],
              ["Shot count", product.effects.shotCount?.toString() ?? "—"],
              ["Approx. duration", product.effects.durationSeconds ? `${product.effects.durationSeconds} seconds` : "—"],
              ["Approx. height", product.effects.heightMetres ? `${product.effects.heightMetres} metres` : "Ground level"],
              ["Noise level", NOISE_LABELS[product.effects.noiseLevel]],
              ["Recommended viewing distance", `${product.effects.viewingDistanceMetres} metres`],
              ["Suitable occasions", product.effects.occasions.map((o) => o.replace(/-/g, " ")).join(", ")],
            ]}
          />
        )}

        {tab === "Technical" && (
          <SpecTable
            rows={[
              ["SKU", product.sku],
              ["HSN code", product.hsnCode],
              ["Brand", brandName(product.brandSlug)],
              ["Manufacturer", product.technical.manufacturer],
              ["Pack quantity", `${product.technical.packQuantity} per box`],
              ["Carton quantity", `${product.technical.cartonQuantity} per carton`],
              ["Gross weight", `${product.technical.grossWeightKg} kg`],
              ["Net weight", product.technical.netWeightKg ? `${product.technical.netWeightKg} kg (approx.)` : "—"],
              ["Dimensions", product.technical.dimensionsCm ? `${product.technical.dimensionsCm} cm` : "—"],
              ["Storage", product.technical.storage],
            ]}
          />
        )}

        {tab === "Safety" && (
          <div className="max-w-3xl space-y-5 text-sm leading-relaxed">
            <div className="rounded-xl border border-flame/40 bg-flame/10 px-4 py-3 text-sm font-semibold text-[#ff9a9c]">
              {product.safety.outdoorOnly && "Outdoor use only. "}
              Recommended age {product.safety.minAge}+
              {product.safety.adultSupervision && " — adult supervision mandatory"}.
            </div>
            <div>
              <h3 className="mb-2 font-bold">Lighting & handling</h3>
              <ul className="list-disc space-y-1.5 pl-5 text-cream-dim">
                {product.safety.instructions.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 font-bold">Storage precautions</h3>
              <ul className="list-disc space-y-1.5 pl-5 text-cream-dim">
                {product.safety.storagePrecautions.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
            <p className="text-xs text-faint">
              Compliance: use of fireworks is subject to local laws, court directions and seasonal
              timings set by authorities in your area. Please verify current rules before
              purchase and use.
            </p>
          </div>
        )}

        {tab === "Delivery & Pickup" && (
          <SpecTable
            rows={[
              ["Pickup", service.pickupAvailable ? "Available from our Gadarpur godown (choose a slot at checkout)" : "Not available for your selection"],
              ["Dispatch estimate", service.dispatchEstimate],
              ["Freight responsibility", service.freightNote],
              ["Transport", service.transportAvailable ? "Approved explosive-licensed transporters" : "Transport not currently offered for your state"],
              ["Serviceability", service.headline],
            ]}
          />
        )}

        {tab === "Reviews" && <ReviewsPanel product={product} reviews={reviews} />}
      </div>
    </section>
  );
}

function SpecTable({ rows }: { rows: [string, string][] }) {
  return (
    <div className="max-w-3xl overflow-hidden rounded-2xl border border-line-soft">
      <table className="w-full text-sm">
        <tbody className="divide-y divide-line-soft">
          {rows.map(([label, value]) => (
            <tr key={label} className="odd:bg-charcoal">
              <th scope="row" className="w-2/5 px-4 py-3 text-left align-top font-semibold text-muted">
                {label}
              </th>
              <td className="px-4 py-3 text-cream-dim">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ReviewsPanel({ product, reviews }: { product: Product; reviews: Review[] }) {
  const [form, setForm] = useState({ rating: 5, title: "", body: "" });
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, ...form }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="grid max-w-5xl gap-10 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <p className="text-sm text-muted">
            No approved reviews yet for this product. Verified buyers can be first to review.
          </p>
        ) : (
          reviews.map((r) => (
            <article key={r.id} className="rounded-2xl border border-line-soft bg-charcoal p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Rating value={r.rating} />
                <span className="text-xs text-faint">{formatDate(r.createdAt)}</span>
              </div>
              <h3 className="mt-2 text-sm font-bold">{r.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-cream-dim">{r.body}</p>
              <p className="mt-3 text-xs text-muted">
                {r.authorLabel} {r.verified && <span className="font-bold text-success">• Verified purchase</span>}
              </p>
            </article>
          ))
        )}
      </div>

      <div className="rounded-2xl border border-line-soft bg-charcoal p-5">
        <h3 className="font-display text-lg font-bold">Write a review</h3>
        <p className="mt-1 text-xs text-muted">
          Reviews are published after moderation. Photo/video attachments can be shared on
          WhatsApp and added by our team.
        </p>
        {state === "done" ? (
          <p className="mt-4 rounded-xl border border-success/40 bg-success/10 px-4 py-3 text-sm font-semibold text-success">
            Thank you! Your review has been submitted for moderation.
          </p>
        ) : (
          <form onSubmit={submit} className="mt-4 space-y-3">
            <div>
              <label htmlFor="rev-rating" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
                Rating
              </label>
              <select
                id="rev-rating"
                value={form.rating}
                onChange={(e) => setForm((f) => ({ ...f, rating: Number(e.target.value) }))}
                className="w-full rounded-xl border border-line bg-night-soft px-4 py-2.5 text-sm"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} star{n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="rev-title" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
                Title
              </label>
              <input
                id="rev-title"
                required
                maxLength={80}
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="w-full rounded-xl border border-line bg-night-soft px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="rev-body" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
                Your experience
              </label>
              <textarea
                id="rev-body"
                required
                maxLength={600}
                rows={4}
                value={form.body}
                onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
                className="w-full rounded-xl border border-line bg-night-soft px-4 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={state === "busy"}
              className="w-full rounded-full bg-ember py-2.5 text-sm font-bold text-night hover:bg-gold disabled:opacity-50"
            >
              {state === "busy" ? "Submitting…" : "Submit for moderation"}
            </button>
            {state === "error" && (
              <p role="alert" className="text-xs text-danger">
                Could not submit right now — please try again.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
