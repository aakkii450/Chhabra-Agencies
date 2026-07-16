import { describe, expect, it } from "vitest";
import {
  canOrderOnCredit,
  computeGst,
  meetsMinimumOrder,
  packPrice,
  unitPrice,
  verifyLine,
} from "@/lib/pricing";
import { PRODUCTS, getProduct } from "@/lib/data/products";

const anar = getProduct("anar-gold-deluxe")!;

const approvedProfile = {
  status: "approved" as const,
  tierDiscountPct: 3,
  customerDiscountPct: 1,
};

describe("unitPrice", () => {
  it("returns retail price for guests", () => {
    expect(unitPrice(anar)).toBe(anar.retailPrice);
  });

  it("returns retail price for pending wholesale accounts", () => {
    expect(unitPrice(anar, { wholesaleProfile: { ...approvedProfile, status: "pending" } })).toBe(
      anar.retailPrice,
    );
  });

  it("applies tier + customer discounts for approved wholesale", () => {
    const price = unitPrice(anar, { wholesaleProfile: approvedProfile });
    expect(price).toBeCloseTo(anar.wholesalePrice * 0.96, 2);
    expect(price).toBeLessThan(anar.retailPrice);
  });
});

describe("packPrice", () => {
  it("applies carton discount", () => {
    const carton = anar.packSizes.find((p) => p.key === "carton")!;
    const expected = anar.retailPrice * carton.units * (1 - (carton.discountPct ?? 0) / 100);
    expect(packPrice(anar, "carton")).toBeCloseTo(expected, 2);
  });
});

describe("verifyLine", () => {
  it("rejects invalid quantities", () => {
    expect(() => verifyLine(anar, "unit", 0)).toThrow();
    expect(() => verifyLine(anar, "unit", 2.5)).toThrow();
    expect(() => verifyLine(anar, "unit", 100001)).toThrow();
  });

  it("computes line totals server-side", () => {
    const line = verifyLine(anar, "unit", 3);
    expect(line.lineTotal).toBeCloseTo(line.unitPrice * 3, 2);
    expect(line.hsnCode).toBe("36041000");
  });
});

describe("computeGst", () => {
  const lines = [{ lineTotal: 1000, gstRate: 18 }];

  it("splits CGST/SGST for Uttarakhand (intra-state)", () => {
    const gst = computeGst(lines, "UK");
    expect(gst.cgst).toBe(90);
    expect(gst.sgst).toBe(90);
    expect(gst.igst).toBe(0);
    expect(gst.total).toBe(180);
  });

  it("charges IGST for inter-state buyers", () => {
    const gst = computeGst(lines, "UP");
    expect(gst.igst).toBe(180);
    expect(gst.cgst).toBe(0);
  });
});

describe("meetsMinimumOrder", () => {
  it("reports shortfall", () => {
    const check = meetsMinimumOrder(20000, 25000);
    expect(check.ok).toBe(false);
    expect(check.shortfall).toBe(5000);
  });
});

describe("canOrderOnCredit", () => {
  const base = {
    status: "approved" as const,
    creditEnabled: true,
    creditLimit: 100000,
    creditUsed: 40000,
    overdue: false,
  };

  it("denies when credit not enabled (advance-payment default)", () => {
    expect(canOrderOnCredit({ ...base, creditEnabled: false }, 1000).allowed).toBe(false);
  });

  it("denies overdue accounts", () => {
    expect(canOrderOnCredit({ ...base, overdue: true }, 1000).allowed).toBe(false);
  });

  it("denies orders above available credit", () => {
    expect(canOrderOnCredit(base, 70000).allowed).toBe(false);
  });

  it("allows within limit", () => {
    const result = canOrderOnCredit(base, 50000);
    expect(result.allowed).toBe(true);
    expect(result.availableCredit).toBe(60000);
  });
});

describe("catalogue integrity", () => {
  it("has at least 30 demo products, all flagged as placeholders", () => {
    expect(PRODUCTS.length).toBeGreaterThanOrEqual(30);
    expect(PRODUCTS.every((p) => p.isPlaceholder)).toBe(true);
  });

  it("keeps wholesale price below retail, and retail at/below MRP", () => {
    for (const p of PRODUCTS) {
      expect(p.wholesalePrice).toBeLessThan(p.retailPrice);
      expect(p.retailPrice).toBeLessThanOrEqual(p.mrp);
    }
  });

  it("has unique slugs and SKUs", () => {
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(PRODUCTS.length);
    expect(new Set(PRODUCTS.map((p) => p.sku)).size).toBe(PRODUCTS.length);
  });
});
