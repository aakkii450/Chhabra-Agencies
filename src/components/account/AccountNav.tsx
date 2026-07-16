"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Heart,
  LayoutDashboard,
  ListOrdered,
  LogOut,
  MapPin,
  ShieldCheck,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/lib/types";

export function AccountNav({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { href: "/account", label: "Overview", icon: LayoutDashboard },
    { href: "/account/orders", label: "My Orders", icon: ListOrdered },
    { href: "/account/addresses", label: "Addresses", icon: MapPin },
    { href: "/account/wishlist", label: "Wishlist", icon: Heart },
    { href: "/account/wholesale", label: "Wholesale Dashboard", icon: Store },
    ...(role === "admin"
      ? [{ href: "/admin", label: "Admin Panel", icon: ShieldCheck }]
      : []),
  ];

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <nav aria-label="Account" className="h-fit rounded-2xl border border-line-soft bg-charcoal p-2 lg:sticky lg:top-40">
      <ul className="flex flex-wrap gap-1 lg:flex-col">
        {links.map((l) => {
          const active = pathname === l.href;
          return (
            <li key={l.href} className="w-full max-lg:w-auto">
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold",
                  active ? "bg-ember/15 text-ember" : "text-cream-dim hover:bg-ash hover:text-cream",
                )}
              >
                <l.icon size={16} aria-hidden />
                {l.label}
              </Link>
            </li>
          );
        })}
        <li className="w-full max-lg:w-auto">
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-muted hover:bg-ash hover:text-flame"
          >
            <LogOut size={16} aria-hidden />
            Sign out
          </button>
        </li>
      </ul>
    </nav>
  );
}
