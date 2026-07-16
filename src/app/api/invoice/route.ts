import { getSessionUser } from "@/lib/auth/session";
import { findOrderByNumber } from "@/lib/server/store";
import { BUSINESS } from "@/lib/constants";

/**
 * Printable GST invoice (HTML — print to PDF from the browser).
 * Access: the order's owner (session) or admin.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const orderNumber = url.searchParams.get("order") ?? "";
  const order = findOrderByNumber(orderNumber);
  const user = await getSessionUser();

  if (!order) return new Response("Order not found", { status: 404 });
  const isOwner = user && order.userId === user.id;
  const isAdmin = user?.role === "admin";
  if (!isOwner && !isAdmin) {
    return new Response("Sign in to download this invoice.", { status: 403 });
  }

  const rows = order.items
    .map(
      (i, n) => `<tr>
        <td>${n + 1}</td><td>${escapeHtml(i.name)}<br><small>SKU ${i.sku} • ${i.packLabel}</small></td>
        <td>${i.hsnCode}</td><td>${i.quantity}</td>
        <td>₹${i.unitPrice.toFixed(2)}</td><td>${i.gstRate}%</td><td>₹${i.lineTotal.toFixed(2)}</td>
      </tr>`,
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Invoice ${order.orderNumber}</title>
<style>
  body{font-family:Arial,Helvetica,sans-serif;max-width:800px;margin:24px auto;padding:0 16px;color:#111}
  h1{font-size:20px} table{width:100%;border-collapse:collapse;margin-top:16px}
  th,td{border:1px solid #bbb;padding:8px;font-size:13px;text-align:left}
  th{background:#f4f4f4} .totals td{font-weight:bold}
  .muted{color:#666;font-size:12px} .head{display:flex;justify-content:space-between;gap:24px}
  @media print {.noprint{display:none}}
</style></head><body>
<div class="noprint" style="text-align:right"><button onclick="window.print()">Print / Save PDF</button></div>
<div class="head">
  <div>
    <h1>${BUSINESS.name}</h1>
    <p class="muted">${BUSINESS.address.line1}, ${BUSINESS.address.district},<br>${BUSINESS.address.stateName} ${BUSINESS.address.pin} • ${BUSINESS.phone}<br>
    ${BUSINESS.licenceNote}</p>
  </div>
  <div style="text-align:right">
    <h2>TAX INVOICE</h2>
    <p class="muted">Invoice/Order: <strong>${order.orderNumber}</strong><br>Date: ${order.placedAt.slice(0, 10)}<br>Payment: ${order.paymentMethod} (${order.paymentStatus})</p>
  </div>
</div>
<p><strong>Billed to:</strong> ${escapeHtml(order.customerName)} • ${escapeHtml(order.customerPhone)}<br>
${order.address ? `${escapeHtml(order.address.line1)}, ${escapeHtml(order.address.district)}, ${order.address.stateName} ${order.address.pin}` : "Pickup at Gadarpur godown"}
${order.address?.gstin ? `<br>GSTIN: ${order.address.gstin}` : ""}</p>
<table>
  <thead><tr><th>#</th><th>Item</th><th>HSN</th><th>Qty</th><th>Rate</th><th>GST</th><th>Amount</th></tr></thead>
  <tbody>${rows}</tbody>
  <tbody class="totals">
    <tr><td colspan="6">Taxable value</td><td>₹${order.gst.taxableValue.toFixed(2)}</td></tr>
    ${order.discount > 0 ? `<tr><td colspan="6">Discount (${order.couponCode ?? "coupon"})</td><td>−₹${order.discount.toFixed(2)}</td></tr>` : ""}
    ${order.gst.igst > 0
      ? `<tr><td colspan="6">IGST</td><td>₹${order.gst.igst.toFixed(2)}</td></tr>`
      : `<tr><td colspan="6">CGST</td><td>₹${order.gst.cgst.toFixed(2)}</td></tr><tr><td colspan="6">SGST</td><td>₹${order.gst.sgst.toFixed(2)}</td></tr>`}
    <tr><td colspan="6">Grand total</td><td>₹${order.grandTotal.toFixed(2)}</td></tr>
  </tbody>
</table>
<p class="muted">Freight: ${escapeHtml(order.freightNote)} (${order.freightResponsibility}). ${order.notes ? `Notes: ${escapeHtml(order.notes)}.` : ""}<br>
This is a computer-generated demo invoice (placeholder data). Subject to ${BUSINESS.address.stateName} jurisdiction.</p>
</body></html>`;

  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
