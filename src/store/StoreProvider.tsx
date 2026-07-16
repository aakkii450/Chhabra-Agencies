"use client";

/**
 * Global client store: location selection, cart, wishlist, enquiry basket
 * and recently-viewed — persisted to localStorage. Server-side prices are
 * always re-verified at checkout; this store only carries references
 * (productId + pack + quantity), never prices.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import type {
  CartLine,
  EnquiryLine,
  LocationSelection,
  PackKey,
} from "@/lib/types";

interface StoreState {
  hydrated: boolean;
  location: LocationSelection | null;
  setLocation: (loc: LocationSelection) => void;
  locationModalOpen: boolean;
  openLocationModal: () => void;
  closeLocationModal: () => void;

  cart: CartLine[];
  addToCart: (productId: string, packKey: PackKey, quantity: number) => void;
  updateCartLine: (productId: string, packKey: PackKey, quantity: number) => void;
  removeCartLine: (productId: string, packKey: PackKey) => void;
  clearCart: () => void;
  cartCount: number;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  enquiry: EnquiryLine[];
  addToEnquiry: (productId: string, packKey: PackKey, quantity: number, note?: string) => void;
  removeEnquiryLine: (productId: string, packKey: PackKey) => void;
  clearEnquiry: () => void;

  recentlyViewed: string[];
  recordView: (productId: string) => void;

  quickViewSlug: string | null;
  setQuickViewSlug: (slug: string | null) => void;

  toast: string | null;
  notify: (message: string) => void;
}

const StoreContext = createContext<StoreState | null>(null);

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full/blocked — non-fatal */
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [location, setLocationState] = useState<LocationSelection | null>(null);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [enquiry, setEnquiry] = useState<EnquiryLine[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [quickViewSlug, setQuickViewSlug] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // One-time hydration from localStorage — must run after mount so server and
  // first client render match. The single cascading render is intentional.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const loc = load<LocationSelection | null>(STORAGE_KEYS.location, null);
    setLocationState(loc);
    setCart(load(STORAGE_KEYS.cart, []));
    setWishlist(load(STORAGE_KEYS.wishlist, []));
    setEnquiry(load(STORAGE_KEYS.enquiry, []));
    setRecentlyViewed(load(STORAGE_KEYS.recentlyViewed, []));
    setHydrated(true);
    if (!loc) setLocationModalOpen(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const setLocation = useCallback((loc: LocationSelection) => {
    setLocationState(loc);
    save(STORAGE_KEYS.location, loc);
    setLocationModalOpen(false);
  }, []);

  const addToCart = useCallback(
    (productId: string, packKey: PackKey, quantity: number) => {
      setCart((prev) => {
        const existing = prev.find(
          (l) => l.productId === productId && l.packKey === packKey,
        );
        const next = existing
          ? prev.map((l) =>
              l === existing ? { ...l, quantity: l.quantity + quantity } : l,
            )
          : [
              ...prev,
              { productId, packKey, quantity, addedAt: new Date().toISOString() },
            ];
        save(STORAGE_KEYS.cart, next);
        return next;
      });
    },
    [],
  );

  const updateCartLine = useCallback(
    (productId: string, packKey: PackKey, quantity: number) => {
      setCart((prev) => {
        const next =
          quantity <= 0
            ? prev.filter((l) => !(l.productId === productId && l.packKey === packKey))
            : prev.map((l) =>
                l.productId === productId && l.packKey === packKey
                  ? { ...l, quantity }
                  : l,
              );
        save(STORAGE_KEYS.cart, next);
        return next;
      });
    },
    [],
  );

  const removeCartLine = useCallback((productId: string, packKey: PackKey) => {
    setCart((prev) => {
      const next = prev.filter(
        (l) => !(l.productId === productId && l.packKey === packKey),
      );
      save(STORAGE_KEYS.cart, next);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    save(STORAGE_KEYS.cart, []);
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      save(STORAGE_KEYS.wishlist, next);
      return next;
    });
  }, []);

  const addToEnquiry = useCallback(
    (productId: string, packKey: PackKey, quantity: number, note?: string) => {
      setEnquiry((prev) => {
        const existing = prev.find(
          (l) => l.productId === productId && l.packKey === packKey,
        );
        const next = existing
          ? prev.map((l) =>
              l === existing ? { ...l, quantity: l.quantity + quantity, note } : l,
            )
          : [
              ...prev,
              { productId, packKey, quantity, note, addedAt: new Date().toISOString() },
            ];
        save(STORAGE_KEYS.enquiry, next);
        return next;
      });
    },
    [],
  );

  const removeEnquiryLine = useCallback((productId: string, packKey: PackKey) => {
    setEnquiry((prev) => {
      const next = prev.filter(
        (l) => !(l.productId === productId && l.packKey === packKey),
      );
      save(STORAGE_KEYS.enquiry, next);
      return next;
    });
  }, []);

  const clearEnquiry = useCallback(() => {
    setEnquiry([]);
    save(STORAGE_KEYS.enquiry, []);
  }, []);

  const recordView = useCallback((productId: string) => {
    setRecentlyViewed((prev) => {
      const next = [productId, ...prev.filter((id) => id !== productId)].slice(0, 12);
      save(STORAGE_KEYS.recentlyViewed, next);
      return next;
    });
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, l) => sum + l.quantity, 0),
    [cart],
  );

  const value: StoreState = useMemo(
    () => ({
      hydrated,
      location,
      setLocation,
      locationModalOpen,
      openLocationModal: () => setLocationModalOpen(true),
      closeLocationModal: () => setLocationModalOpen(false),
      cart,
      addToCart,
      updateCartLine,
      removeCartLine,
      clearCart,
      cartCount,
      wishlist,
      toggleWishlist,
      enquiry,
      addToEnquiry,
      removeEnquiryLine,
      clearEnquiry,
      recentlyViewed,
      recordView,
      quickViewSlug,
      setQuickViewSlug,
      toast,
      notify,
    }),
    [
      hydrated, location, setLocation, locationModalOpen, cart, addToCart,
      updateCartLine, removeCartLine, clearCart, cartCount, wishlist,
      toggleWishlist, enquiry, addToEnquiry, removeEnquiryLine, clearEnquiry,
      recentlyViewed, recordView, quickViewSlug, toast, notify,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreState {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
