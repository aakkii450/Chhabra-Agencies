"use client";

import { Button } from "@/components/ui/Button";
import { wholesaleAssistance } from "@/lib/whatsapp";
import { useStore } from "@/store/StoreProvider";

export function WhatsAppCtaButton() {
  const { location } = useStore();
  return (
    <Button size="lg" variant="whatsapp" href={wholesaleAssistance(location)} external>
      Chat on WhatsApp
    </Button>
  );
}
