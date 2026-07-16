"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MAIN_NAV, type NavItem } from "@/lib/nav";
import { useStore } from "@/store/StoreProvider";
import { SearchBox } from "@/components/layout/SearchBox";
import { wholesaleAssistance } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Header() {
  const { location, openLocationModal, cartCount, wishlist, hydrated } = useStore();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus on navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const enter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line-soft bg-night/92 backdrop-blur-md">
      {/* Main header row */}
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:gap-5">
        <button
          type="button"
          className="rounded-lg p-2 text-cream lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>

        <Link href="/" className="shrink-0" aria-label="Chhabra Agencies home">
          <Image src="/logo.svg" alt="Chhabra Agencies" width={176} height={38} priority />
        </Link>

        <div className="hidden flex-1 justify-center md:flex">
          <SearchBox />
        </div>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={openLocationModal}
            className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-2 text-xs text-cream-dim hover:border-ember hover:text-cream sm:flex"
          >
            <MapPin size={14} className="text-ember" aria-hidden />
            <span className="max-w-28 truncate">
              {hydrated && location ? `${location.district}, ${location.stateCode}` : "Select location"}
            </span>
          </button>

          <Link
            href="/wholesale"
            className="hidden rounded-full bg-gold/15 px-3.5 py-2 text-xs font-bold text-gold hover:bg-gold/25 xl:block"
          >
            Wholesale Enquiry
          </Link>

          <a
            href={wholesaleAssistance(location)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="hidden rounded-full p-2 text-[#37d06a] hover:bg-ash sm:block"
          >
            <MessageCircle size={20} aria-hidden />
          </a>

          <Link href="/account" aria-label="My account" className="rounded-full p-2 text-cream-dim hover:bg-ash hover:text-cream">
            <User size={20} aria-hidden />
          </Link>

          <Link
            href="/account/wishlist"
            aria-label={`Wishlist${hydrated && wishlist.length ? ` (${wishlist.length} items)` : ""}`}
            className="relative rounded-full p-2 text-cream-dim hover:bg-ash hover:text-cream"
          >
            <Heart size={20} aria-hidden />
            {hydrated && wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-flame px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label={`Cart${hydrated && cartCount ? ` (${cartCount} items)` : ""}`}
            className="relative rounded-full p-2 text-cream-dim hover:bg-ash hover:text-cream"
          >
            <ShoppingCart size={20} aria-hidden />
            {hydrated && cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-ember px-1 text-[10px] font-bold text-night">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile search */}
      <div className="border-t border-line-soft px-4 py-2 md:hidden">
        <SearchBox compact />
      </div>

      {/* Desktop navigation + mega menu */}
      <nav ref={navRef} aria-label="Main" className="relative hidden border-t border-line-soft lg:block">
        <ul className="mx-auto flex max-w-7xl items-center gap-1 px-4">
          {MAIN_NAV.map((item) => (
            <li
              key={item.label}
              onMouseEnter={() => item.columns && enter(item.label)}
              onMouseLeave={leave}
            >
              <Link
                href={item.href}
                aria-expanded={item.columns ? openMenu === item.label : undefined}
                onFocus={() => item.columns && enter(item.label)}
                className={cn(
                  "flex items-center gap-1 px-4 py-3 text-sm font-semibold hover:text-ember",
                  item.highlight ? "text-gold" : "text-cream-dim",
                  openMenu === item.label && "text-ember",
                )}
              >
                {item.label}
                {item.columns && <ChevronDown size={13} aria-hidden />}
              </Link>
              {item.columns && openMenu === item.label && (
                <MegaPanel item={item} onLeave={leave} onEnter={() => enter(item.label)} />
              )}
            </li>
          ))}
          <li className="ml-auto">
            <Link href="/track-order" className="px-4 py-3 text-sm font-semibold text-cream-dim hover:text-ember">
              Track Order
            </Link>
          </li>
          <li>
            <Link href="/safety" className="px-4 py-3 text-sm font-semibold text-cream-dim hover:text-ember">
              Safety Guide
            </Link>
          </li>
        </ul>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
    </header>
  );
}

function MegaPanel({
  item,
  onEnter,
  onLeave,
}: {
  item: NavItem;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="absolute inset-x-0 top-full z-40 border-b border-line bg-night-soft/98 shadow-card backdrop-blur"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {item.columns!.map((col) => (
          <div key={col.title} className="min-w-0">
            {col.image && (
              <Link href={col.href} className="group mb-4 block overflow-hidden rounded-xl border border-line">
                <Image
                  src={col.image}
                  alt={col.title}
                  width={280}
                  height={160}
                  className="h-28 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
            )}
            <Link
              href={col.href}
              className="mb-3 block text-xs font-bold uppercase tracking-[0.15em] text-gold hover:text-ember"
            >
              {col.title}
            </Link>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-cream-dim hover:text-ember">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <div className="max-h-[70dvh] overflow-y-auto border-t border-line bg-night-soft lg:hidden">
      <nav aria-label="Mobile">
        <ul className="divide-y divide-line-soft px-4 py-2">
          {MAIN_NAV.map((item) => (
            <li key={item.label}>
              {item.columns ? (
                <>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-3 text-sm font-semibold"
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                  >
                    <span className={item.highlight ? "text-gold" : undefined}>{item.label}</span>
                    <ChevronDown
                      size={15}
                      aria-hidden
                      className={cn("transition-transform", expanded === item.label && "rotate-180")}
                    />
                  </button>
                  {expanded === item.label && (
                    <div className="space-y-4 pb-4 pl-3">
                      {item.columns.map((col) => (
                        <div key={col.title}>
                          <Link
                            href={col.href}
                            onClick={onClose}
                            className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-gold"
                          >
                            {col.title}
                          </Link>
                          <ul className="space-y-1.5">
                            {col.links.map((l) => (
                              <li key={l.href}>
                                <Link
                                  href={l.href}
                                  onClick={onClose}
                                  className="text-sm text-cream-dim hover:text-ember"
                                >
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link href={item.href} onClick={onClose} className="block py-3 text-sm font-semibold">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
          {[
            { label: "Track Order", href: "/track-order" },
            { label: "Safety Guide", href: "/safety" },
            { label: "Help Centre", href: "/help" },
            { label: "About Us", href: "/about" },
            { label: "Contact", href: "/contact" },
          ].map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={onClose} className="block py-3 text-sm font-semibold text-cream-dim">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
