/**
 * Generates deterministic SVG placeholder artwork for the demo catalogue.
 * Re-run with `node scripts/generate-placeholders.mjs` after adding slugs.
 * All output is clearly watermarked "PLACEHOLDER".
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const OUT = join(ROOT, "public", "img");

function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function rng(seed) {
  let s = seed || 1;
  return () => {
    s = Math.imul(s ^ (s >>> 15), s | 1);
    s ^= s + Math.imul(s ^ (s >>> 7), s | 61);
    return ((s ^ (s >>> 14)) >>> 0) / 4294967296;
  };
}

const PALETTES = [
  ["#ff7a1a", "#f2b544", "#e5383b"],
  ["#f2b544", "#ffd97d", "#ff7a1a"],
  ["#3fb968", "#a7e8bd", "#f2b544"],
  ["#5aa9e6", "#9ad1ff", "#c77dff"],
  ["#e5383b", "#ff8fa3", "#f2b544"],
  ["#c77dff", "#e0aaff", "#5aa9e6"],
  ["#e8e8ec", "#c0c0cc", "#f2b544"],
];

function burst(cx, cy, radius, colors, rand, rays = 18) {
  let s = "";
  for (let i = 0; i < rays; i++) {
    const angle = (i / rays) * Math.PI * 2 + rand() * 0.2;
    const len = radius * (0.65 + rand() * 0.35);
    const x2 = cx + Math.cos(angle) * len;
    const y2 = cy + Math.sin(angle) * len;
    const color = colors[i % colors.length];
    s += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="2.5" stroke-linecap="round" opacity="0.9"/>`;
    s += `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="${(2 + rand() * 3).toFixed(1)}" fill="${color}"/>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="${radius * 0.12}" fill="#fff8ec" opacity="0.95"/>`;
  return s;
}

function sparks(w, h, rand, n = 26) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 0.6 + rand() * 1.8;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#f2b544" opacity="${(0.15 + rand() * 0.5).toFixed(2)}"/>`;
  }
  return s;
}

function esc(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function wrap(label, max = 20) {
  const words = label.split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > max) {
      if (line) lines.push(line.trim());
      line = w;
    } else line = (line + " " + w).trim();
  }
  if (line) lines.push(line.trim());
  return lines.slice(0, 3);
}

function art({ slug, label, w, h, variant = 0, kind = "product" }) {
  const seed = hash(slug) + variant * 7919;
  const rand = rng(seed);
  const palette = PALETTES[seed % PALETTES.length];
  const cx = w * (0.3 + rand() * 0.4);
  const cy = h * (0.3 + rand() * 0.25);
  const radius = Math.min(w, h) * (0.24 + rand() * 0.12);
  const g1 = `#12121b`;
  const g2 = `#0b0b10`;
  const lines = wrap(label, w > 700 ? 26 : 18);
  const fontSize = w > 700 ? 44 : Math.max(15, Math.min(20, (w * 0.82) / (Math.max(...lines.map((l) => l.length)) * 0.58)));
  const textY = h - (kind === "hero" ? h * 0.3 : lines.length * (fontSize + 4) + 34);
  const text = lines
    .map(
      (l, i) =>
        `<text x="${w / 2}" y="${textY + i * (fontSize + 6)}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${fontSize}" fill="#f4efe6">${esc(l)}</text>`,
    )
    .join("");
  const secondBurst =
    kind === "hero" || variant === 1
      ? burst(w * (0.68 + rand() * 0.2), h * (0.28 + rand() * 0.2), radius * 0.7, palette, rand, 14)
      : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)} placeholder image">
<defs>
<radialGradient id="bg" cx="50%" cy="30%" r="90%">
<stop offset="0%" stop-color="${g1}"/><stop offset="100%" stop-color="${g2}"/>
</radialGradient>
</defs>
<rect width="${w}" height="${h}" fill="url(#bg)"/>
${sparks(w, h, rand, kind === "hero" ? 60 : 26)}
${burst(cx, cy, radius, palette, rand)}
${secondBurst}
${text}
<text x="${w / 2}" y="${h - 12}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${w > 700 ? 18 : 10}" letter-spacing="2" fill="#98939f">PLACEHOLDER IMAGE</text>
</svg>`;
}

function write(dir, name, svg) {
  mkdirSync(join(OUT, dir), { recursive: true });
  writeFileSync(join(OUT, dir, `${name}.svg`), svg);
}

/* ----------------------------- Slug lists ---------------------------- */

const PRODUCTS = [
  ["skyburst-120-shots", "SkyBurst 120 Shots"],
  ["crackling-king-60", "Crackling King 60"],
  ["colour-rain-30", "Colour Rain 30"],
  ["whistling-rocket-pack", "Whistling Rocket Pack"],
  ["thunder-sky-shot", "Thunder Sky Shot"],
  ["emerald-peacock-shell", "Emerald Peacock Shell"],
  ["silver-spiral-repeater", "Silver Spiral Repeater 45"],
  ["lunar-halo-100", "Lunar Halo 100"],
  ["anar-gold-deluxe", "Anar Gold Deluxe"],
  ["anar-tricolour", "Anar Tricolour"],
  ["chakkar-deluxe-big", "Ground Chakkar Deluxe"],
  ["chakkar-whistling", "Whistling Chakkar"],
  ["glitter-fountain-xl", "Glitter Fountain XL"],
  ["colour-match-box", "Colour Matches"],
  ["pencil-magic-colours", "Magic Colour Pencils"],
  ["smoke-rainbow-set", "Rainbow Smoke Set"],
  ["hydro-bomb-classic", "Hydro Bomb Classic"],
  ["laxmi-cracker-pack", "Classic Crackers"],
  ["garland-1000-wala", "Garland Ladi 1000 Wala"],
  ["bijli-red-100", "Red Bijli Crackers"],
  ["sound-express-series", "Sound Express Series"],
  ["atom-thunder-box", "Atom Thunder Box"],
  ["sparkler-gold-30cm", "Gold Sparklers 30cm"],
  ["sparkler-green-30cm", "Green Sparklers 30cm"],
  ["sparkler-red-15cm", "Red Sparklers 15cm"],
  ["sparkler-electric-50cm", "Electric Sparklers 50cm"],
  ["sparkler-colour-mix", "Colour Sparkler Mix"],
  ["kids-joy-pack", "Kids Joy Pack"],
  ["family-utsav-pack", "Family Utsav Pack"],
  ["premium-celebration-box", "Premium Celebration Box"],
  ["budget-dhamaka-box", "Budget Dhamaka Box"],
  ["corporate-gift-hamper", "Corporate Gift Hamper"],
  ["wholesale-carton-sparklers", "Sparkler Master Carton"],
  ["wholesale-carton-anar", "Anar Master Carton"],
  ["distributor-mega-pack", "Distributor Mega Pack"],
  ["clearance-mixed-lot", "Clearance Mixed Lot"],
  ["wedding-sky-package", "Wedding Sky Package"],
  ["stage-silver-fountain-set", "Stage Silver Fountain Set"],
];

const CATEGORIES = [
  ["aerial-fireworks", "Aerial Fireworks"],
  ["ground-fireworks", "Ground Fireworks"],
  ["sound-fireworks", "Sound Fireworks"],
  ["sparklers", "Sparklers"],
  ["gift-packs", "Family & Gift Packs"],
  ["wholesale", "Wholesale"],
  ["events", "Events"],
];

const TILES = [
  ["sky-shots", "Sky Shots"],
  ["flower-pots", "Flower Pots"],
  ["chakkars", "Chakkars"],
  ["sparklers", "Sparklers"],
  ["crackers", "Crackers"],
  ["rockets", "Rockets"],
  ["gift-boxes", "Gift Boxes"],
  ["family-packs", "Family Packs"],
  ["wholesale-cartons", "Wholesale Cartons"],
  ["wedding-packages", "Wedding Packages"],
];

const COLLECTIONS = [
  ["new-arrivals", "New Arrivals"],
  ["best-sellers", "Best Sellers"],
  ["diwali-best-sellers", "Diwali Best Sellers"],
  ["low-noise", "Low-Noise Range"],
  ["most-colourful", "Premium Colour Effects"],
  ["budget-friendly", "Budget Friendly"],
  ["high-shot-count", "High Shot Count"],
  ["family-packs", "Family Celebration Packs"],
  ["loudest", "Loudest"],
  ["premium-range", "Premium Range"],
  ["diwali-specials", "Diwali Specials"],
  ["wedding-specials", "Wedding Specials"],
];

const HEROES = [
  ["hero-wholesale", "Wholesale Fireworks Since 1990"],
  ["hero-celebration", "Make Every Celebration Spectacular"],
  ["hero-sourcing", "Direct From Sivakasi"],
  ["hero-diwali", "Diwali Advance Booking"],
];

const OCCASIONS = [
  ["diwali", "Diwali"],
  ["wedding", "Weddings"],
  ["corporate", "Corporate Events"],
  ["festivals", "Festivals"],
  ["birthday", "Birthdays"],
  ["religious", "Religious Celebrations"],
  ["reselling", "Retail Reselling"],
  ["distribution", "Wholesale Distribution"],
];

const BRANDS = [
  ["sivakasi-star", "Sivakasi Star"],
  ["golden-flame", "Golden Flame"],
  ["utsav-pyro", "Utsav Pyro"],
  ["nightsky-works", "NightSky Works"],
  ["veer-crackers", "Veer Crackers"],
  ["roshni-fireworks", "Roshni Fireworks"],
];

const BLOG = [
  ["diwali-buying-guide", "Diwali Buying Guide"],
  ["wholesale-supply", "Wholesale Supply"],
  ["family-safety", "Family Safety"],
  ["wedding-planning", "Wedding Planning"],
];

for (const [slug, label] of PRODUCTS) {
  write("products", slug, art({ slug, label, w: 600, h: 600 }));
  write("products", `${slug}-alt`, art({ slug, label, w: 600, h: 600, variant: 1 }));
}
for (const [slug, label] of CATEGORIES)
  write("categories", slug, art({ slug: `cat-${slug}`, label, w: 640, h: 480 }));
for (const [slug, label] of TILES)
  write("tiles", slug, art({ slug: `tile-${slug}`, label, w: 480, h: 600 }));
for (const [slug, label] of COLLECTIONS)
  write("collections", slug, art({ slug: `col-${slug}`, label, w: 640, h: 400 }));
for (const [slug] of HEROES)
  write("hero", slug, art({ slug: `hero-${slug}`, label: "", w: 1600, h: 700, kind: "hero" }));
for (const [slug, label] of OCCASIONS)
  write("occasions", slug, art({ slug: `occ-${slug}`, label, w: 640, h: 800 }));
for (const [slug, label] of BLOG)
  write("blog", slug, art({ slug: `blog-${slug}`, label, w: 960, h: 540 }));

for (const [slug, label] of BRANDS) {
  const seed = hash(slug);
  const color = PALETTES[seed % PALETTES.length][0];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="96" viewBox="0 0 240 96" role="img" aria-label="${esc(label)} placeholder logo">
<rect width="240" height="96" rx="12" fill="#16161f"/>
<circle cx="36" cy="48" r="14" fill="none" stroke="${color}" stroke-width="3"/>
<circle cx="36" cy="48" r="4" fill="${color}"/>
<text x="62" y="46" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="17" fill="#f4efe6">${esc(label)}</text>
<text x="62" y="66" font-family="Arial, Helvetica, sans-serif" font-size="10" letter-spacing="1.5" fill="#98939f">PLACEHOLDER BRAND</text>
</svg>`;
  write("brands", slug, svg);
}

/* Logo + OG default */
mkdirSync(join(ROOT, "public"), { recursive: true });
writeFileSync(
  join(ROOT, "public", "logo.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="48" viewBox="0 0 220 48" role="img" aria-label="Chhabra Agencies">
<g>
<circle cx="24" cy="24" r="3.5" fill="#fff8ec"/>
${Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2;
  const x2 = 24 + Math.cos(a) * 15;
  const y2 = 24 + Math.sin(a) * 15;
  const c = i % 2 ? "#f2b544" : "#ff7a1a";
  return `<line x1="24" y1="24" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`;
}).join("")}
</g>
<text x="50" y="28" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="19" fill="#f4efe6">CHHABRA</text>
<text x="50" y="42" font-family="Arial, Helvetica, sans-serif" font-weight="600" font-size="11" letter-spacing="3.5" fill="#f2b544">AGENCIES</text>
</svg>`,
);

write(".", "og-default", art({ slug: "og-default", label: "Chhabra Agencies — Fireworks Since 1990", w: 1200, h: 630, kind: "hero", variant: 1 }));

console.log("Placeholder artwork generated.");
