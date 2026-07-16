import { describe, expect, it } from "vitest";
import { getRule, productAvailableAt, summarise } from "@/lib/serviceability";
import type { LocationSelection } from "@/lib/types";

const ukRetailPickup: LocationSelection = {
  stateCode: "UK", stateName: "Uttarakhand", district: "Rudrapur",
  pin: "263153", fulfilment: "pickup", customerType: "retail",
};

describe("serviceability rules", () => {
  it("enables full service for Uttarakhand", () => {
    const rule = getRule("UK");
    expect(rule.serviceable).toBe(true);
    expect(rule.retailCheckoutEnabled).toBe(true);
    expect(rule.pickupAvailable).toBe(true);
  });

  it("defaults unknown/unconfigured states to quotation-only, no checkout", () => {
    const rule = getRule("KL");
    expect(rule.serviceable).toBe(false);
    expect(rule.retailCheckoutEnabled).toBe(false);
    expect(rule.wholesaleCheckoutEnabled).toBe(false);
    expect(rule.quotationOnly).toBe(true);
  });

  it("enables checkout for UK retail pickup", () => {
    const summary = summarise(ukRetailPickup);
    expect(summary.checkoutEnabled).toBe(true);
    expect(summary.requiresQuotation).toBe(false);
  });

  it("blocks retail delivery checkout for UP, allows wholesale", () => {
    const retail = summarise({ ...ukRetailPickup, stateCode: "UP", fulfilment: "delivery" });
    expect(retail.checkoutEnabled).toBe(false);
    const wholesale = summarise({
      ...ukRetailPickup, stateCode: "UP", fulfilment: "delivery", customerType: "wholesaler",
    });
    expect(wholesale.checkoutEnabled).toBe(true);
    expect(wholesale.minOrder).toBe(50000);
  });

  it("forces quotation flow for Delhi (NCR restrictions)", () => {
    const summary = summarise({
      ...ukRetailPickup, stateCode: "DL", fulfilment: "delivery", customerType: "wholesaler",
    });
    expect(summary.checkoutEnabled).toBe(false);
    expect(summary.requiresQuotation).toBe(true);
  });
});

describe("productAvailableAt", () => {
  it("honours state allowlists", () => {
    const restricted = { availability: ["UK", "UP"] as string[], wholesaleOnly: false };
    expect(productAvailableAt(restricted, ukRetailPickup)).toBe(true);
    expect(productAvailableAt(restricted, { ...ukRetailPickup, stateCode: "MH" })).toBe(false);
  });

  it("treats 'all' as available everywhere", () => {
    expect(
      productAvailableAt({ availability: "all", wholesaleOnly: false }, {
        ...ukRetailPickup,
        stateCode: "TN",
      }),
    ).toBe(true);
  });
});
