import { describe, expect, it } from "vitest";
import { gstInvoiceExport, salesExport, toCsv } from "@/lib/exports/tally";
import type { Order } from "@/lib/types";

const order: Order = {
  id: "o-test",
  orderNumber: "CA-2026-9999",
  userId: null,
  customerName: 'Test "Traders", Rudrapur',
  customerPhone: "+91 9999999999",
  customerType: "wholesaler",
  orderType: "transport",
  status: "dispatched",
  items: [
    {
      productId: "p-001", sku: "CA-AER-001", name: "SkyBurst 120 Shots",
      packKey: "unit", packLabel: "1 piece", unitsPerPack: 1, quantity: 2,
      unitPrice: 2350, lineTotal: 4700, gstRate: 18, hsnCode: "36041000",
    },
  ],
  subtotal: 4700,
  gst: { taxableValue: 4700, cgst: 423, sgst: 423, igst: 0, total: 846 },
  freightNote: "To-pay",
  freightResponsibility: "to-pay",
  discount: 0,
  grandTotal: 5546,
  paymentMethod: "bank-transfer",
  paymentStatus: "paid",
  placedAt: "2026-07-10T10:00:00.000Z",
  updatedAt: "2026-07-12T10:00:00.000Z",
  timeline: [],
};

describe("toCsv", () => {
  it("escapes quotes and commas", () => {
    const csv = toCsv(["a", "b"], [['say "hi", ok', 5]]);
    expect(csv).toContain('"say ""hi"", ok"');
  });

  it("prefixes a UTF-8 BOM for Excel", () => {
    expect(toCsv(["x"], []).charCodeAt(0)).toBe(0xfeff);
  });
});

describe("salesExport", () => {
  it("includes HSN, GST split and order reference per line", () => {
    const csv = salesExport([order]);
    expect(csv).toContain("CA-2026-9999");
    expect(csv).toContain("36041000");
    expect(csv).toContain("423"); // CGST/SGST split
    expect(csv).toContain("HSN Code");
    expect(csv).toContain("Transport / Freight");
  });
});

describe("gstInvoiceExport", () => {
  it("produces one row per order with tax totals", () => {
    const csv = gstInvoiceExport([order]);
    const lines = csv.trim().split("\r\n");
    expect(lines).toHaveLength(2);
    expect(lines[1]).toContain("4700");
    expect(lines[1]).toContain("846");
  });
});
