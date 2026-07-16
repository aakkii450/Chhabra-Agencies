import { FileSpreadsheet } from "lucide-react";

const EXPORTS = [
  {
    type: "sales",
    title: "Sales Register (Tally-ready)",
    detail: "One row per order line: voucher date, order reference, HSN, taxable value, CGST/SGST/IGST split, payment status, transport details.",
  },
  {
    type: "gst-invoices",
    title: "GST Invoice Summary",
    detail: "One row per invoice: GSTIN, place of supply, taxable value, tax split and totals — ready for GSTR workings.",
  },
  {
    type: "customers",
    title: "Customers & Outstanding",
    detail: "Wholesale customer master with tiers, credit limits, outstanding balances, due dates and overdue flags.",
  },
  {
    type: "products",
    title: "Product / Stock Master",
    detail: "SKU, HSN, GST rate, MRP, retail and wholesale rates, MOQs, carton quantities and live stock status.",
  },
  {
    type: "audit",
    title: "Admin Audit Log",
    detail: "Every important admin change with actor, action, entity and timestamp.",
  },
];

export default function AdminExports() {
  return (
    <div className="space-y-5">
      <p className="rounded-2xl border border-line-soft bg-charcoal px-4 py-3 text-xs leading-relaxed text-muted">
        CSV exports open directly in Excel and map onto Tally import conventions. The export
        builders live in <code className="text-gold">src/lib/exports/tally.ts</code> — direct
        Tally XML/ODBC integration can be added behind the same interfaces later (configure via
        environment variables).
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {EXPORTS.map((e) => (
          <a
            key={e.type}
            href={`/api/exports/${e.type}`}
            className="group rounded-2xl border border-line-soft bg-charcoal p-5 transition-colors hover:border-gold/50"
          >
            <FileSpreadsheet size={22} className="mb-2.5 text-gold" aria-hidden />
            <h2 className="text-sm font-bold group-hover:text-gold">{e.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">{e.detail}</p>
            <p className="mt-3 text-xs font-bold text-ember">Download CSV →</p>
          </a>
        ))}
      </div>
    </div>
  );
}
