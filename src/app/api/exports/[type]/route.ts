import { getSessionUser, requireRole } from "@/lib/auth/session";
import { getDb } from "@/lib/server/store";
import { PRODUCTS } from "@/lib/data/products";
import {
  customersExport,
  gstInvoiceExport,
  productsExport,
  salesExport,
  toCsv,
} from "@/lib/exports/tally";
import { unitPrice } from "@/lib/pricing";

/**
 * Tally-compatible CSV exports.
 * - sales / gst-invoices / customers / products / audit → admin only
 * - price-list → approved wholesale accounts (their own slab prices) or admin
 */
export async function GET(
  req: Request,
  { params }: { params: Promise<{ type: string }> },
) {
  const { type } = await params;
  const db = getDb();

  if (type === "price-list") {
    const user = await getSessionUser();
    const profile = user ? db.wholesaleProfiles.get(user.id) : undefined;
    const isAdmin = user?.role === "admin";
    if (!isAdmin && profile?.status !== "approved") {
      return new Response("Approved wholesale account required for the price list.", { status: 403 });
    }
    const csv = toCsv(
      ["SKU", "Product", "Category", "Unit", "MOQ (wholesale)", "Carton Qty", "Wholesale Rate (₹)", "MRP (₹)", "GST %", "HSN"],
      PRODUCTS.map((p) => [
        p.sku,
        p.name,
        p.categorySlug,
        p.unitLabel,
        p.moqWholesale,
        p.technical.cartonQuantity,
        isAdmin ? p.wholesalePrice : unitPrice(p, { wholesaleProfile: profile }),
        p.mrp,
        p.gstRate,
        p.hsnCode,
      ]),
    );
    return csvResponse(csv, "chhabra-wholesale-price-list.csv");
  }

  const admin = await requireRole("admin");
  if (!admin) return new Response("Admin access required.", { status: 403 });

  const orders = [...db.orders.values()];
  switch (type) {
    case "sales":
      return csvResponse(salesExport(orders), "tally-sales-register.csv");
    case "gst-invoices":
      return csvResponse(gstInvoiceExport(orders), "tally-gst-invoices.csv");
    case "customers":
      return csvResponse(
        customersExport([...db.wholesaleProfiles.values()]),
        "tally-customers-outstanding.csv",
      );
    case "products":
      return csvResponse(productsExport(PRODUCTS), "tally-product-master.csv");
    case "audit":
      return csvResponse(
        toCsv(
          ["Time", "Actor", "Action", "Entity", "Detail"],
          db.auditLog.map((l) => [l.at, l.actor, l.action, l.entity, l.detail]),
        ),
        "admin-audit-log.csv",
      );
    default:
      return new Response("Unknown export type.", { status: 404 });
  }
}

function csvResponse(csv: string, filename: string): Response {
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
