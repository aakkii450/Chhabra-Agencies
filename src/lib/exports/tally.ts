/**
 * Tally-compatible CSV/Excel export builders.
 *
 * These produce GST-ready flat files (CSV renders in Excel directly) that map
 * cleanly onto Tally import conventions: voucher/order reference, HSN code,
 * taxable value, CGST/SGST/IGST split, payment status, customer outstanding
 * and transport details. Direct Tally XML/ODBC integration can be layered on
 * later behind the same interfaces (see docs in README → Tally).
 */

import type { Order, Product, WholesaleProfile } from "@/lib/types";

function csvEscape(value: string | number | undefined | null): string {
  const s = value === undefined || value === null ? "" : String(value);
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function toCsv(headers: string[], rows: (string | number | undefined | null)[][]): string {
  const lines = [headers.map(csvEscape).join(",")];
  for (const row of rows) lines.push(row.map(csvEscape).join(","));
  // BOM so Excel opens UTF-8 (₹, Hindi names) correctly.
  return "﻿" + lines.join("\r\n");
}

/** Sales register: one row per order line, GST split per line. */
export function salesExport(orders: Order[]): string {
  const headers = [
    "Voucher Date", "Order Reference", "Order Type", "Customer Name", "Customer Type",
    "State", "GSTIN", "Item Name", "SKU", "HSN Code", "Pack", "Quantity",
    "Rate", "Taxable Value", "GST Rate %", "CGST", "SGST", "IGST",
    "Line Total (incl. GST)", "Payment Method", "Payment Status", "Order Status",
    "Transport / Freight", "Notes",
  ];
  const rows: (string | number)[][] = [];
  for (const order of orders) {
    const intra = order.gst.igst === 0;
    for (const item of order.items) {
      const tax = (item.lineTotal * item.gstRate) / 100;
      rows.push([
        order.placedAt.slice(0, 10),
        order.orderNumber,
        order.orderType,
        order.customerName,
        order.customerType,
        order.address?.stateName ?? "Uttarakhand",
        order.address?.gstin ?? "",
        item.name,
        item.sku,
        item.hsnCode,
        item.packLabel,
        item.quantity,
        item.unitPrice,
        item.lineTotal,
        item.gstRate,
        intra ? Math.round((tax / 2) * 100) / 100 : 0,
        intra ? Math.round((tax / 2) * 100) / 100 : 0,
        intra ? 0 : Math.round(tax * 100) / 100,
        Math.round((item.lineTotal + tax) * 100) / 100,
        order.paymentMethod,
        order.paymentStatus,
        order.status,
        `${order.freightResponsibility}${order.transportPreference ? ` via ${order.transportPreference}` : ""}`,
        order.notes ?? "",
      ]);
    }
  }
  return toCsv(headers, rows);
}

/** GST invoice summary: one row per order. */
export function gstInvoiceExport(orders: Order[]): string {
  const headers = [
    "Invoice Date", "Order Reference", "Customer Name", "GSTIN", "Place of Supply",
    "HSN Code", "Taxable Value", "CGST", "SGST", "IGST", "Total Tax",
    "Invoice Total", "Payment Status",
  ];
  const rows = orders.map((o) => [
    o.placedAt.slice(0, 10),
    o.orderNumber,
    o.customerName,
    o.address?.gstin ?? "",
    o.address?.stateName ?? "Uttarakhand",
    o.items[0]?.hsnCode ?? "36041000",
    o.gst.taxableValue,
    o.gst.cgst,
    o.gst.sgst,
    o.gst.igst,
    o.gst.total,
    o.grandTotal,
    o.paymentStatus,
  ]);
  return toCsv(headers, rows);
}

/** Customer master with outstanding balances (when enabled). */
export function customersExport(profiles: WholesaleProfile[]): string {
  const headers = [
    "Business Name", "Contact Person", "Mobile", "Email", "GSTIN", "State",
    "District", "PIN", "Customer Type", "Tier", "Status",
    "Credit Enabled", "Credit Limit", "Credit Used", "Outstanding", "Due Date", "Overdue",
    "Account Manager",
  ];
  const rows = profiles.map((p) => [
    p.businessName,
    p.contactPerson,
    p.mobile,
    p.email,
    p.gstin,
    p.stateCode,
    p.district,
    p.pin,
    p.customerType,
    p.tier,
    p.status,
    p.creditEnabled ? "Yes" : "No",
    p.creditLimit,
    p.creditUsed,
    p.creditUsed,
    p.creditDueDate ?? "",
    p.overdue ? "Yes" : "No",
    p.accountManager,
  ]);
  return toCsv(headers, rows);
}

/** Product/stock master. */
export function productsExport(products: Product[]): string {
  const headers = [
    "SKU", "Product Name", "Category", "Brand", "HSN Code", "GST Rate %",
    "MRP", "Retail Price", "Wholesale Price", "MOQ (Retail)", "MOQ (Wholesale)",
    "Pack Qty", "Carton Qty", "Stock", "Stock Status",
  ];
  const rows = products.map((p) => [
    p.sku,
    p.name,
    p.categorySlug,
    p.brandSlug,
    p.hsnCode,
    p.gstRate,
    p.mrp,
    p.retailPrice,
    p.wholesalePrice,
    p.moqRetail,
    p.moqWholesale,
    p.technical.packQuantity,
    p.technical.cartonQuantity,
    p.stock,
    p.stock === 0 ? "Out of stock" : p.stock <= p.lowStockThreshold ? "Low stock" : "In stock",
  ]);
  return toCsv(headers, rows);
}
