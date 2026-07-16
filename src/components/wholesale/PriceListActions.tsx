"use client";

import { FileDown, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { priceListRequest } from "@/lib/whatsapp";
import { useStore } from "@/store/StoreProvider";

export function PriceListActions() {
  const { location } = useStore();
  return (
    <div className="space-y-2.5">
      <Button className="w-full" href="/account/wholesale">
        <FileDown size={16} aria-hidden /> Download from Dashboard
      </Button>
      <Button variant="whatsapp" className="w-full" href={priceListRequest(location)} external>
        <MessageCircle size={16} aria-hidden /> Request on WhatsApp
      </Button>
      <Button variant="outline" className="w-full" href="/contact?topic=price-list">
        Request by Email
      </Button>
    </div>
  );
}
