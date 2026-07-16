import type { Category } from "@/lib/types";

export const CATEGORIES: Category[] = [
  {
    slug: "aerial-fireworks",
    name: "Aerial Fireworks",
    tagline: "Sky-filling shots, cakes and shells",
    description:
      "Multi-shot cakes, sky shots, rockets and fancy shells that light up the night sky. Sourced directly from Sivakasi manufacturers for consistent effects and dependable performance.",
    image: "/img/categories/aerial-fireworks.svg",
    featured: true,
    subcategories: [
      { slug: "sky-shots", name: "Sky Shots" },
      { slug: "multi-shot-cakes", name: "Multi-Shot Cakes" },
      { slug: "aerial-repeaters", name: "Aerial Repeaters" },
      { slug: "rockets", name: "Rockets" },
      { slug: "fancy-shells", name: "Fancy Shells" },
      { slug: "colour-shots", name: "Colour Shots" },
    ],
  },
  {
    slug: "ground-fireworks",
    name: "Ground Fireworks",
    tagline: "Fountains, flower pots and chakkars",
    description:
      "Family favourites for every courtyard: anar (flower pots), ground chakkars, fountains, colour matches, pencils and smoke items with rich colour effects.",
    image: "/img/categories/ground-fireworks.svg",
    featured: true,
    subcategories: [
      { slug: "fountains", name: "Fountains" },
      { slug: "flower-pots", name: "Flower Pots" },
      { slug: "ground-chakkars", name: "Ground Chakkars" },
      { slug: "colour-matches", name: "Colour Matches" },
      { slug: "pencil-fireworks", name: "Pencil Fireworks" },
      { slug: "smoke-items", name: "Smoke Items" },
    ],
  },
  {
    slug: "sound-fireworks",
    name: "Sound Fireworks",
    tagline: "Crackers, garlands and sound series",
    description:
      "Traditional sound crackers, garland ladis, bijli crackers and celebration sound series — stocked in retail packs and full wholesale cartons.",
    image: "/img/categories/sound-fireworks.svg",
    featured: true,
    subcategories: [
      { slug: "bombs", name: "Bombs" },
      { slug: "crackers", name: "Crackers" },
      { slug: "garland-crackers", name: "Garland Crackers" },
      { slug: "bijli-crackers", name: "Bijli Crackers" },
      { slug: "sound-series", name: "Sound Series" },
    ],
  },
  {
    slug: "sparklers",
    name: "Sparklers",
    tagline: "Phuljhari for every hand",
    description:
      "Red, green, gold, electric and colour sparklers in 7cm to 50cm sizes — the safest way for children (with adult supervision) to join the celebration.",
    image: "/img/categories/sparklers.svg",
    featured: true,
    subcategories: [
      { slug: "red-sparklers", name: "Red Sparklers" },
      { slug: "green-sparklers", name: "Green Sparklers" },
      { slug: "gold-sparklers", name: "Gold Sparklers" },
      { slug: "electric-sparklers", name: "Electric Sparklers" },
      { slug: "colour-sparklers", name: "Colour Sparklers" },
    ],
  },
  {
    slug: "gift-packs",
    name: "Family & Gift Packs",
    tagline: "Curated boxes for gifting & family nights",
    description:
      "Ready-to-gift assortments: kids packs, family packs, premium gift boxes, budget boxes, Diwali combos and corporate gift packs with GST invoicing.",
    image: "/img/categories/gift-packs.svg",
    featured: true,
    subcategories: [
      { slug: "kids-packs", name: "Kids Packs" },
      { slug: "family-packs", name: "Family Packs" },
      { slug: "premium-gift-boxes", name: "Premium Gift Boxes" },
      { slug: "budget-boxes", name: "Budget Boxes" },
      { slug: "diwali-combos", name: "Diwali Combos" },
      { slug: "corporate-gift-packs", name: "Corporate Gift Packs" },
    ],
  },
  {
    slug: "wholesale",
    name: "Wholesale",
    tagline: "Cartons, case packs and bulk deals",
    description:
      "Full cartons, case packs, distributor packs and pallet deals at wholesale rates for approved buyers. GST invoices, transport assistance and advance-payment benefits.",
    image: "/img/categories/wholesale.svg",
    featured: true,
    subcategories: [
      { slug: "full-cartons", name: "Full Cartons" },
      { slug: "case-packs", name: "Case Packs" },
      { slug: "distributor-packs", name: "Distributor Packs" },
      { slug: "bulk-deals", name: "Pallet / Large Bulk Deals" },
      { slug: "wholesale-best-sellers", name: "Wholesale Best Sellers" },
      { slug: "clearance-stock", name: "Clearance Stock" },
    ],
  },
  {
    slug: "events",
    name: "Events",
    tagline: "Weddings, festivals and functions",
    description:
      "Curated fireworks for weddings, corporate events, religious functions and stage celebrations — planned with quantity, timing and safety guidance.",
    image: "/img/categories/events.svg",
    subcategories: [
      { slug: "wedding-fireworks", name: "Wedding Fireworks" },
      { slug: "festival-packages", name: "Festival Packages" },
      { slug: "corporate-events", name: "Corporate Events" },
      { slug: "religious-events", name: "Religious Events" },
      { slug: "stage-items", name: "Stage & Celebration Items" },
    ],
  },
];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getSubcategory(categorySlug: string, subSlug: string) {
  return getCategory(categorySlug)?.subcategories.find((s) => s.slug === subSlug);
}
