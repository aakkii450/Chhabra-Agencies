import type { Metadata } from "next";
import { HeroSlider } from "@/components/home/HeroSlider";
import {
  BrandCarousel,
  BudgetShop,
  CategoryTiles,
  ComboPacksSection,
  NewArrivalsSection,
  OccasionCards,
  ReviewsSection,
  SafetySection,
  TrendingCollections,
  WholesaleDeals,
  WhyChoose,
} from "@/components/home/sections";
import { DemoVideos } from "@/components/home/DemoVideos";
import { FaqSection, WholesaleCTA } from "@/components/home/WholesaleCtaFaq";
import { productsWithVideos } from "@/lib/catalog";
import { JsonLd, localBusinessJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Chhabra Agencies — Wholesale & Retail Fireworks in Uttarakhand Since 1990",
  description:
    "Fireworks wholesaler and dealer in Gadarpur, Uttarakhand. Direct Sivakasi sourcing, Diwali crackers wholesale, gift boxes, wedding fireworks, GST invoicing and licensed storage — trusted since 1990.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <HeroSlider />
      <CategoryTiles />
      <TrendingCollections />
      <NewArrivalsSection />
      <WholesaleDeals />
      <BudgetShop />
      <ComboPacksSection />
      <OccasionCards />
      <BrandCarousel />
      <DemoVideos products={productsWithVideos()} />
      <WhyChoose />
      <ReviewsSection />
      <SafetySection />
      <WholesaleCTA />
      <FaqSection />
    </>
  );
}
