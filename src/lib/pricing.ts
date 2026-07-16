/**
 * Server-authoritative pricing.
 *
 * SECURITY: the browser never supplies prices. Checkout and quotation APIs
 * recompute every line from the catalogue + the customer's verified account
 * profile using these functions.
 */

import type {
  CustomerType,
  GstBreakup,
  PackKey,
  PackSize,
  Product,
  WholesaleProfile,
} from "@/lib/types";
import { BUSINESS } from "@/lib/constants";

export interface PriceContext {
  /** Approved wholesale profile, if the signed-in user has one. */
  wholesaleProfile?: Pick<
    WholesaleProfile,
    "status" | "tierDiscountPct" | "customerDiscountPct"
  > | null;
  customerType?: CustomerType;
}

export function isApprovedWholesale(ctx: PriceContext): boolean {
  return ctx.wholesaleProfile?.status === "approved";
}

/** Per-unit price for a product given who is buying. */
export function unitPrice(product: Product, ctx: PriceContext = {}): number {
  if (!isApprovedWholesale(ctx)) return product.retailPrice;
  const base = product.wholesalePrice;
  const tierPct = ctx.wholesaleProfile?.tierDiscountPct ?? 0;
  const customerPct = ctx.wholesaleProfile?.customerDiscountPct ?? 0;
  const discounted = base * (1 - (tierPct + customerPct) / 100);
  return Math.max(0, round2(discounted));
}

export function findPack(product: Product, packKey: PackKey): PackSize {
  const pack = product.packSizes.find((p) => p.key === packKey);
  return pack ?? product.packSizes[0];
}

/** Price of one pack (unit/packet/box/carton) for the buyer context. */
export function packPrice(
  product: Product,
  packKey: PackKey,
  ctx: PriceContext = {},
): number {
  const pack = findPack(product, packKey);
  const perUnit = unitPrice(product, ctx);
  const gross = perUnit * pack.units;
  const discounted = pack.discountPct ? gross * (1 - pack.discountPct / 100) : gross;
  return round2(discounted);
}

export function packMrp(product: Product, packKey: PackKey): number {
  const pack = findPack(product, packKey);
  return round2(product.mrp * pack.units);
}

export interface VerifiedLine {
  productId: string;
  sku: string;
  name: string;
  packKey: PackKey;
  packLabel: string;
  unitsPerPack: number;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  gstRate: number;
  hsnCode: string;
}

/** Recompute a cart line entirely from trusted data. Throws on bad input. */
export function verifyLine(
  product: Product,
  packKey: PackKey,
  quantity: number,
  ctx: PriceContext = {},
): VerifiedLine {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10000) {
    throw new Error(`Invalid quantity for ${product.sku}`);
  }
  const pack = findPack(product, packKey);
  const price = packPrice(product, pack.key, ctx);
  return {
    productId: product.id,
    sku: product.sku,
    name: product.name,
    packKey: pack.key,
    packLabel: pack.label,
    unitsPerPack: pack.units,
    quantity,
    unitPrice: price,
    lineTotal: round2(price * quantity),
    gstRate: product.gstRate,
    hsnCode: product.hsnCode,
  };
}

/**
 * GST breakup. Intra-state (Uttarakhand) splits into CGST+SGST; inter-state
 * charges IGST. Prices in the catalogue are GST-exclusive.
 */
export function computeGst(
  lines: { lineTotal: number; gstRate: number }[],
  buyerStateCode: string,
): GstBreakup {
  const taxableValue = round2(lines.reduce((sum, l) => sum + l.lineTotal, 0));
  const tax = round2(
    lines.reduce((sum, l) => sum + (l.lineTotal * l.gstRate) / 100, 0),
  );
  const intraState = buyerStateCode === BUSINESS.address.stateCode;
  return {
    taxableValue,
    cgst: intraState ? round2(tax / 2) : 0,
    sgst: intraState ? round2(tax / 2) : 0,
    igst: intraState ? 0 : tax,
    total: tax,
  };
}

/** Minimum-order check in rupees for the buyer type. */
export function meetsMinimumOrder(
  subtotal: number,
  minOrder: number,
): { ok: boolean; shortfall: number } {
  const ok = subtotal >= minOrder;
  return { ok, shortfall: ok ? 0 : round2(minOrder - subtotal) };
}

/**
 * Credit-order gate. Credit is NEVER default — it must be explicitly enabled
 * by the administrator, and is blocked when the limit or due date is breached.
 */
export function canOrderOnCredit(
  profile: Pick<
    WholesaleProfile,
    "status" | "creditEnabled" | "creditLimit" | "creditUsed" | "overdue"
  > | null | undefined,
  orderTotal: number,
): { allowed: boolean; reason?: string; availableCredit: number } {
  if (!profile || profile.status !== "approved") {
    return { allowed: false, reason: "Wholesale account not approved.", availableCredit: 0 };
  }
  if (!profile.creditEnabled) {
    return {
      allowed: false,
      reason: "Credit ordering is not enabled for this account. Default payment mode is advance payment.",
      availableCredit: 0,
    };
  }
  const available = round2(Math.max(0, profile.creditLimit - profile.creditUsed));
  if (profile.overdue) {
    return {
      allowed: false,
      reason: "Account has overdue payments. Please clear dues to place credit orders.",
      availableCredit: available,
    };
  }
  if (orderTotal > available) {
    return {
      allowed: false,
      reason: `Order exceeds available credit of ₹${available.toLocaleString("en-IN")}.`,
      availableCredit: available,
    };
  }
  return { allowed: true, availableCredit: available };
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
