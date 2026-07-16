/**
 * Location serviceability engine.
 *
 * Fireworks are regulated products: nothing here promises delivery anywhere.
 * Every rule is administrator-configured (see db/schema.sql →
 * serviceability_rules). The defaults below are conservative placeholders —
 * Chhabra Agencies must review and enable each state deliberately.
 */

import type {
  CustomerType,
  FulfilmentMode,
  LocationSelection,
  Product,
  ServiceabilityRule,
} from "@/lib/types";
import { INDIAN_STATES } from "@/lib/constants";

/**
 * PLACEHOLDER RULESET — review before launch.
 * - Uttarakhand: full service (home state, pickup + transport).
 * - Neighbouring states: wholesale transport dispatch with quotation-first.
 * - Everywhere else: browse + enquiry only, checkout disabled.
 */
const CONFIGURED: Record<string, Partial<ServiceabilityRule>> = {
  UK: {
    serviceable: true,
    retailCheckoutEnabled: true,
    wholesaleCheckoutEnabled: true,
    pickupAvailable: true,
    transportAvailable: true,
    quotationOnly: false,
    minOrderRetail: 500,
    minOrderWholesale: 25000,
    dispatchEstimate: "Pickup same day • Local dispatch in 1–2 working days",
    freightNote: "Local delivery/transport charges shared before confirmation.",
  },
  UP: {
    serviceable: true,
    retailCheckoutEnabled: false,
    wholesaleCheckoutEnabled: true,
    pickupAvailable: true,
    transportAvailable: true,
    quotationOnly: false,
    minOrderRetail: 0,
    minOrderWholesale: 50000,
    dispatchEstimate: "Wholesale dispatch in 2–4 working days via approved transporter",
    freightNote: "Freight to-pay (customer account) unless agreed otherwise.",
  },
  DL: {
    serviceable: true,
    retailCheckoutEnabled: false,
    wholesaleCheckoutEnabled: false,
    pickupAvailable: true,
    transportAvailable: true,
    quotationOnly: true,
    minOrderRetail: 0,
    minOrderWholesale: 100000,
    dispatchEstimate: "Subject to NCR regulations — quotation & compliance check first",
    freightNote: "Serviceability confirmed per current NCR rules before dispatch.",
    notes: "Delhi NCR has product-type restrictions (e.g. green crackers only periods).",
  },
  HR: {
    serviceable: true,
    retailCheckoutEnabled: false,
    wholesaleCheckoutEnabled: false,
    pickupAvailable: true,
    transportAvailable: true,
    quotationOnly: true,
    minOrderRetail: 0,
    minOrderWholesale: 75000,
    dispatchEstimate: "Quotation first • dispatch 3–5 working days after confirmation",
    freightNote: "Freight arranged by customer or billed to-pay.",
  },
  HP: {
    serviceable: true,
    retailCheckoutEnabled: false,
    wholesaleCheckoutEnabled: true,
    pickupAvailable: true,
    transportAvailable: true,
    quotationOnly: false,
    minOrderRetail: 0,
    minOrderWholesale: 50000,
    dispatchEstimate: "Wholesale dispatch in 3–5 working days via approved transporter",
    freightNote: "Hill-route freight quoted per consignment.",
  },
  PB: {
    serviceable: true,
    retailCheckoutEnabled: false,
    wholesaleCheckoutEnabled: true,
    pickupAvailable: true,
    transportAvailable: true,
    quotationOnly: false,
    minOrderRetail: 0,
    minOrderWholesale: 50000,
    dispatchEstimate: "Wholesale dispatch in 3–5 working days via approved transporter",
    freightNote: "Freight to-pay unless agreed otherwise.",
  },
  RJ: {
    serviceable: true,
    retailCheckoutEnabled: false,
    wholesaleCheckoutEnabled: false,
    pickupAvailable: true,
    transportAvailable: true,
    quotationOnly: true,
    minOrderRetail: 0,
    minOrderWholesale: 75000,
    dispatchEstimate: "Quotation first • dispatch 4–6 working days after confirmation",
    freightNote: "Freight arranged by customer or billed to-pay.",
  },
};

const UNSERVICEABLE_DEFAULT: Omit<ServiceabilityRule, "stateCode" | "stateName"> = {
  serviceable: false,
  retailCheckoutEnabled: false,
  wholesaleCheckoutEnabled: false,
  pickupAvailable: true, // anyone may collect from Gadarpur with valid compliance
  transportAvailable: false,
  quotationOnly: true,
  minOrderRetail: 0,
  minOrderWholesale: 0,
  dispatchEstimate: "Not currently serviceable for dispatch — pickup or enquiry only",
  freightNote: "Send an enquiry; our team will confirm if supply is possible for your area.",
};

export function getRule(stateCode: string): ServiceabilityRule {
  const state = INDIAN_STATES.find((s) => s.code === stateCode);
  const stateName = state?.name ?? stateCode;
  const configured = CONFIGURED[stateCode];
  return {
    stateCode,
    stateName,
    ...UNSERVICEABLE_DEFAULT,
    ...configured,
  };
}

export function getAllRules(): ServiceabilityRule[] {
  return INDIAN_STATES.map((s) => getRule(s.code));
}

export interface ServiceabilitySummary {
  rule: ServiceabilityRule;
  /** Whether checkout is possible for this visitor at all. */
  checkoutEnabled: boolean;
  /** Whether to steer the visitor to the quotation flow. */
  requiresQuotation: boolean;
  pickupAvailable: boolean;
  transportAvailable: boolean;
  minOrder: number;
  dispatchEstimate: string;
  freightNote: string;
  headline: string;
}

export function summarise(location: LocationSelection | null): ServiceabilitySummary {
  const rule = getRule(location?.stateCode ?? "UK");
  const wholesaleLike =
    location?.customerType === "wholesaler" ||
    location?.customerType === "distributor" ||
    location?.customerType === "event";
  const isPickup = location?.fulfilment === "pickup";

  const checkoutEnabled = isPickup
    ? rule.pickupAvailable && !rule.quotationOnly
    : wholesaleLike
      ? rule.wholesaleCheckoutEnabled
      : rule.retailCheckoutEnabled;

  const requiresQuotation = !checkoutEnabled;

  const headline = !rule.serviceable
    ? `Dispatch to ${rule.stateName} is not enabled yet — pickup from Gadarpur or send an enquiry.`
    : isPickup
      ? `Pickup available at our Gadarpur godown for ${rule.stateName} customers.`
      : checkoutEnabled
        ? `Serviceable • ${rule.dispatchEstimate}`
        : `Quotation-first for ${rule.stateName} — our team confirms serviceability & freight.`;

  return {
    rule,
    checkoutEnabled,
    requiresQuotation,
    pickupAvailable: rule.pickupAvailable,
    transportAvailable: rule.transportAvailable,
    minOrder: wholesaleLike ? rule.minOrderWholesale : rule.minOrderRetail,
    dispatchEstimate: rule.dispatchEstimate,
    freightNote: rule.freightNote,
    headline,
  };
}

/** Whether a specific product may be shown as available for the location. */
export function productAvailableAt(
  product: Pick<Product, "availability" | "wholesaleOnly">,
  location: LocationSelection | null,
): boolean {
  if (!location) return true;
  if (product.availability !== "all" && !product.availability.includes(location.stateCode)) {
    return false;
  }
  return true;
}

export function customerTypeLabel(type: CustomerType | undefined): string {
  switch (type) {
    case "wholesaler": return "Wholesaler";
    case "distributor": return "Distributor";
    case "event": return "Event Buyer";
    default: return "Retail Customer";
  }
}

export function fulfilmentLabel(mode: FulfilmentMode | undefined): string {
  return mode === "delivery" ? "Wholesale Delivery" : "Retail Pickup";
}
