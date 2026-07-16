import type { PaymentMethod } from "@/lib/types";

export interface PaymentOption {
  value: PaymentMethod;
  label: string;
  hint: string;
  /** Available for pickup orders. */
  pickup: boolean;
  /** Available for transport/delivery orders. */
  delivery: boolean;
  /** Requires an approved wholesale account with credit enabled. */
  creditOnly?: boolean;
  /** Requires Razorpay keys to be configured. */
  requiresRazorpay?: boolean;
}

/**
 * Configurable payment methods. BNPL is intentionally NOT offered.
 * Administrators can enable/disable methods via env or the settings table.
 */
export const PAYMENT_OPTIONS: PaymentOption[] = [
  { value: "upi", label: "UPI", hint: "Pay via any UPI app — ID shared on order confirmation", pickup: true, delivery: true },
  { value: "razorpay", label: "Razorpay (Cards / UPI / NetBanking)", hint: "Secure online payment", pickup: true, delivery: true, requiresRazorpay: true },
  { value: "bank-transfer", label: "Bank Transfer (NEFT/RTGS/IMPS)", hint: "Account details shared on confirmation — preferred for wholesale", pickup: true, delivery: true },
  { value: "payment-link", label: "Payment Link", hint: "We send a secure link on WhatsApp/email", pickup: true, delivery: true },
  { value: "cash-at-pickup", label: "Cash at Pickup", hint: "Pay at our Gadarpur counter when collecting", pickup: true, delivery: false },
  { value: "approved-credit", label: "Approved Credit", hint: "Only for administrator-approved wholesale accounts within limit", pickup: true, delivery: true, creditOnly: true },
];

export function availablePayments(opts: {
  fulfilment: "pickup" | "delivery";
  razorpayConfigured: boolean;
  creditAllowed: boolean;
}): PaymentOption[] {
  return PAYMENT_OPTIONS.filter((p) => {
    if (opts.fulfilment === "pickup" && !p.pickup) return false;
    if (opts.fulfilment === "delivery" && !p.delivery) return false;
    if (p.requiresRazorpay && !opts.razorpayConfigured) return false;
    if (p.creditOnly && !opts.creditAllowed) return false;
    return true;
  });
}

/** Demo coupon table — replace with admin-managed coupons in production. */
export function validateCoupon(code: string, subtotal: number): { valid: boolean; discount: number; reason?: string } {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return { valid: false, discount: 0, reason: "Empty code" };
  if (normalized === "DIWALI5") {
    if (subtotal < 1000) return { valid: false, discount: 0, reason: "DIWALI5 needs a minimum order of ₹1,000" };
    return { valid: true, discount: Math.round(subtotal * 0.05) };
  }
  if (normalized === "WELCOME100") {
    if (subtotal < 750) return { valid: false, discount: 0, reason: "WELCOME100 needs a minimum order of ₹750" };
    return { valid: true, discount: 100 };
  }
  return { valid: false, discount: 0, reason: "Unknown or expired coupon" };
}
