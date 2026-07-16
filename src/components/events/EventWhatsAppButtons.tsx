"use client";

import { Button } from "@/components/ui/Button";
import { diwaliBooking, weddingEnquiry, wholesaleAssistance } from "@/lib/whatsapp";
import { useStore } from "@/store/StoreProvider";

export function DiwaliWhatsAppButton() {
  const { location } = useStore();
  return (
    <Button size="lg" variant="whatsapp" href={diwaliBooking(location)} external>
      Book on WhatsApp
    </Button>
  );
}

export function WeddingWhatsAppButton() {
  const { location } = useStore();
  return (
    <Button size="lg" variant="whatsapp" href={weddingEnquiry(location)} external>
      Plan on WhatsApp
    </Button>
  );
}

export function CorporateWhatsAppButton() {
  const { location } = useStore();
  return (
    <Button size="lg" variant="whatsapp" href={wholesaleAssistance(location)} external>
      Discuss on WhatsApp
    </Button>
  );
}
