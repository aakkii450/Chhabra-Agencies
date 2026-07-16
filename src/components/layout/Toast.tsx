"use client";

import { useStore } from "@/store/StoreProvider";

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 z-100 -translate-x-1/2 rounded-full border border-line bg-charcoal px-5 py-2.5 text-sm font-semibold text-cream shadow-card animate-fade-up"
    >
      {toast}
    </div>
  );
}
