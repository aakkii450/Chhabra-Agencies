"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/wholesale", label: "Wholesale" },
  { href: "/admin/quotes", label: "Quotations" },
  { href: "/admin/enquiries", label: "Enquiries & Reviews" },
  { href: "/admin/content", label: "Content" },
  { href: "/admin/exports", label: "Exports / Tally" },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin sections" className="scrollbar-slim -mx-1 overflow-x-auto">
      <ul className="flex gap-1 px-1">
        {LINKS.map((l) => {
          const active = pathname === l.href;
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold",
                  active ? "bg-ember text-night" : "bg-charcoal text-cream-dim hover:bg-ash",
                )}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
