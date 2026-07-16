import type { Brand } from "@/lib/types";

/**
 * PLACEHOLDER BRANDS — neutral fictional names until Chhabra Agencies
 * uploads approved manufacturer logos and confirms brand permissions.
 */
export const BRANDS: Brand[] = [
  { slug: "sivakasi-star", name: "Sivakasi Star", origin: "Sivakasi, Tamil Nadu", logo: "/img/brands/sivakasi-star.svg", isPlaceholder: true },
  { slug: "golden-flame", name: "Golden Flame", origin: "Sivakasi, Tamil Nadu", logo: "/img/brands/golden-flame.svg", isPlaceholder: true },
  { slug: "utsav-pyro", name: "Utsav Pyro", origin: "Sivakasi, Tamil Nadu", logo: "/img/brands/utsav-pyro.svg", isPlaceholder: true },
  { slug: "nightsky-works", name: "NightSky Works", origin: "Sivakasi, Tamil Nadu", logo: "/img/brands/nightsky-works.svg", isPlaceholder: true },
  { slug: "veer-crackers", name: "Veer Crackers", origin: "Sivakasi, Tamil Nadu", logo: "/img/brands/veer-crackers.svg", isPlaceholder: true },
  { slug: "roshni-fireworks", name: "Roshni Fireworks", origin: "Sivakasi, Tamil Nadu", logo: "/img/brands/roshni-fireworks.svg", isPlaceholder: true },
];

export function getBrand(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function brandName(slug: string): string {
  return getBrand(slug)?.name ?? slug.replace(/-/g, " ");
}
