"use client";

import { MessageCircle } from "lucide-react";
import { generalHello } from "@/lib/whatsapp";

/** Floating WhatsApp button, present on every page. */
export function WhatsAppFloat() {
  return (
    <a
      href={generalHello()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Chhabra Agencies on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#1da851] p-3.5 text-white shadow-[0_8px_30px_-6px_rgba(29,168,81,0.55)] transition-transform hover:scale-105"
    >
      <MessageCircle size={24} aria-hidden />
    </a>
  );
}
