import type { CollectionDef, Product } from "@/lib/types";

export const COLLECTIONS: CollectionDef[] = [
  {
    slug: "new-arrivals",
    name: "New Arrivals",
    tagline: "Fresh from Sivakasi",
    description:
      "The latest additions to the Chhabra Agencies range — new effects, new packs and new season stock, straight from our Sivakasi manufacturing partners.",
    image: "/img/collections/new-arrivals.svg",
  },
  {
    slug: "best-sellers",
    name: "Best Sellers",
    tagline: "What India actually buys",
    description:
      "Our proven fast movers across three decades of festival seasons — the items wholesalers reorder and families ask for by name.",
    image: "/img/collections/best-sellers.svg",
  },
  {
    slug: "diwali-best-sellers",
    name: "Diwali Best Sellers",
    tagline: "The festival essentials",
    description:
      "The definitive Diwali list: anars, chakkars, sparklers, ladis and family packs that anchor every celebration.",
    image: "/img/collections/diwali-best-sellers.svg",
    featuredOnHome: true,
  },
  {
    slug: "low-noise",
    name: "Low-Noise Range",
    tagline: "Gentle on ears, big on sparkle",
    description:
      "Silent and low-sound fireworks — sparklers, fountains, colour matches and smoke items — ideal for children, elders, pets and noise-sensitive neighbourhoods.",
    image: "/img/collections/low-noise.svg",
    featuredOnHome: true,
  },
  {
    slug: "most-colourful",
    name: "Premium Colour Effects",
    tagline: "Four colours or more, every piece",
    description:
      "Multi-colour cakes, colour-changing anars, rainbow smoke and assorted sparklers — the most vivid pieces in our range.",
    image: "/img/collections/most-colourful.svg",
    featuredOnHome: true,
  },
  {
    slug: "budget-friendly",
    name: "Budget-Friendly Items",
    tagline: "Celebration within reach",
    description:
      "Full festival fun without a heavy bill — dependable classics priced for every pocket.",
    image: "/img/collections/budget-friendly.svg",
    featuredOnHome: true,
  },
  {
    slug: "high-shot-count",
    name: "High Shot Count",
    tagline: "45 shots and up",
    description:
      "Multi-shot cakes and repeaters with 45+ sequenced shots — one fuse, one long show.",
    image: "/img/collections/high-shot-count.svg",
    featuredOnHome: true,
  },
  {
    slug: "family-packs",
    name: "Family Celebration Packs",
    tagline: "One box, whole evening",
    description:
      "Curated assortments balanced for family evenings — from gentle kids packs to complete premium boxes.",
    image: "/img/collections/family-packs.svg",
    featuredOnHome: true,
  },
  {
    slug: "loudest",
    name: "Loudest",
    tagline: "For the sound lovers",
    description:
      "Thunder salutes, atom bombs, garland ladis and sound series — traditional loud crackers for open spaces where local rules permit.",
    image: "/img/collections/loudest.svg",
  },
  {
    slug: "premium-range",
    name: "Premium Range",
    tagline: "Display-grade selection",
    description:
      "Our display-grade line: premium shells, long-duration fountains, 100-shot cakes and gift-grade boxes.",
    image: "/img/collections/premium-range.svg",
  },
  {
    slug: "diwali-specials",
    name: "Diwali Specials",
    tagline: "Season's curated picks",
    description:
      "Seasonal combinations and advance-booking favourites curated for Diwali.",
    image: "/img/collections/diwali-specials.svg",
  },
  {
    slug: "wedding-specials",
    name: "Wedding Specials",
    tagline: "Baraat to finale",
    description:
      "Electric sparklers, colour smoke, garlands and premium aerial pieces for shaadi season.",
    image: "/img/collections/wedding-specials.svg",
  },
];

export function getCollection(slug: string): CollectionDef | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

/** Membership resolver: explicit tags + derived rules. */
export function collectionFilter(slug: string): (p: Product) => boolean {
  switch (slug) {
    case "new-arrivals":
      return (p) => p.badges.includes("new") || p.createdAt >= "2026-06-01";
    case "best-sellers":
      return (p) => p.badges.includes("best-seller") || p.soldCount >= 2000;
    case "low-noise":
      return (p) =>
        p.effects.noiseLevel === "silent" || p.effects.noiseLevel === "low";
    case "loudest":
      return (p) =>
        p.effects.noiseLevel === "very-high" || p.effects.noiseLevel === "high";
    case "most-colourful":
      return (p) => p.effects.colours.length >= 4 || p.collections.includes("most-colourful");
    case "budget-friendly":
      return (p) => p.retailPrice <= 350 || p.collections.includes("budget-friendly");
    case "high-shot-count":
      return (p) => (p.effects.shotCount ?? 0) >= 45;
    case "premium-range":
      return (p) => p.badges.includes("premium") || p.retailPrice >= 3000;
    default:
      return (p) => p.collections.includes(slug);
  }
}
