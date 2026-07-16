/**
 * In-memory demo data store (server side).
 *
 * This stands in for Supabase/PostgreSQL so the whole platform runs with zero
 * configuration. Every entity mirrors a table in `db/schema.sql`; replace the
 * function bodies with real queries when connecting the database. Data resets
 * on server restart — clearly acceptable for demo/placeholder mode and called
 * out in the README.
 */

import "server-only";
import type {
  AuditLogEntry,
  EnquiryTicket,
  Order,
  OrderStatus,
  Quotation,
  Review,
  User,
  WholesaleProfile,
} from "@/lib/types";
import { hashPassword } from "@/lib/auth/password";

interface Db {
  users: Map<string, User>;
  wholesaleProfiles: Map<string, WholesaleProfile>;
  orders: Map<string, Order>;
  quotations: Map<string, Quotation>;
  enquiries: Map<string, EnquiryTicket>;
  reviews: Map<string, Review>;
  auditLog: AuditLogEntry[];
  wishlists: Map<string, string[]>;
  counters: { order: number; quote: number };
}

declare global {
  var __caDb: Db | undefined;
}

function seed(): Db {
  const db: Db = {
    users: new Map(),
    wholesaleProfiles: new Map(),
    orders: new Map(),
    quotations: new Map(),
    enquiries: new Map(),
    reviews: new Map(),
    auditLog: [],
    wishlists: new Map(),
    counters: { order: 1043, quote: 218 },
  };

  /* ------------------------- Demo accounts ------------------------ */
  // Demo credentials are documented in the README. PLACEHOLDER accounts.
  const users: User[] = [
    {
      id: "u-admin",
      email: "admin@chhabraagencies.example",
      passwordHash: hashPassword("Admin@1990"),
      name: "Admin (Demo)",
      phone: "+91 0000000001",
      role: "admin",
      addresses: [],
      createdAt: "2026-01-01T09:00:00.000Z",
      isPlaceholder: true,
    },
    {
      id: "u-retail",
      email: "retail@example.com",
      passwordHash: hashPassword("Retail@123"),
      name: "Demo Retail Customer",
      phone: "+91 0000000002",
      role: "retail",
      addresses: [
        {
          id: "addr-1",
          label: "Home",
          name: "Demo Retail Customer",
          phone: "+91 0000000002",
          line1: "12 Demo Colony",
          district: "Udham Singh Nagar",
          stateCode: "UK",
          stateName: "Uttarakhand",
          pin: "263153",
          isDefault: true,
        },
      ],
      createdAt: "2026-02-15T09:00:00.000Z",
      isPlaceholder: true,
    },
    {
      id: "u-wholesale",
      email: "wholesale@example.com",
      passwordHash: hashPassword("Wholesale@123"),
      name: "Demo Wholesale Buyer",
      phone: "+91 0000000003",
      role: "wholesale",
      addresses: [
        {
          id: "addr-2",
          label: "Shop",
          name: "Demo Fireworks Store",
          phone: "+91 0000000003",
          line1: "Main Bazaar (placeholder)",
          district: "Nainital",
          stateCode: "UK",
          stateName: "Uttarakhand",
          pin: "263139",
          gstin: "05ABCDE1234F1Z5",
          isDefault: true,
        },
      ],
      createdAt: "2026-03-01T09:00:00.000Z",
      isPlaceholder: true,
    },
    {
      id: "u-wholesale-pending",
      email: "applicant@example.com",
      passwordHash: hashPassword("Applicant@123"),
      name: "Demo Pending Applicant",
      phone: "+91 0000000004",
      role: "wholesale",
      addresses: [],
      createdAt: "2026-07-10T09:00:00.000Z",
      isPlaceholder: true,
    },
  ];
  users.forEach((u) => db.users.set(u.id, u));

  /* ---------------------- Wholesale profiles ---------------------- */
  db.wholesaleProfiles.set("u-wholesale", {
    userId: "u-wholesale",
    businessName: "Demo Fireworks Store (placeholder)",
    contactPerson: "Demo Wholesale Buyer",
    mobile: "+91 0000000003",
    whatsapp: "+91 0000000003",
    email: "wholesale@example.com",
    gstin: "05ABCDE1234F1Z5",
    address: "Main Bazaar (placeholder)",
    stateCode: "UK",
    district: "Nainital",
    pin: "263139",
    customerType: "wholesaler",
    expectedVolume: "₹5–10 lakh / season",
    businessCategory: "General store with seasonal fireworks counter",
    documentName: "gst-certificate.pdf (placeholder)",
    preferredTransport: "Approved transporter — to-pay",
    status: "approved",
    tier: "gold",
    tierDiscountPct: 3,
    customerDiscountPct: 1,
    creditEnabled: true,
    creditLimit: 200000,
    creditUsed: 45000,
    creditDueDate: "2026-08-15",
    overdue: false,
    showOutstanding: true,
    accountManager: "Wholesale Desk (placeholder)",
    appliedAt: "2026-03-01T09:00:00.000Z",
    reviewedAt: "2026-03-02T10:00:00.000Z",
    isPlaceholder: true,
  });
  db.wholesaleProfiles.set("u-wholesale-pending", {
    userId: "u-wholesale-pending",
    businessName: "New Traders (placeholder)",
    contactPerson: "Demo Pending Applicant",
    mobile: "+91 0000000004",
    whatsapp: "+91 0000000004",
    email: "applicant@example.com",
    gstin: "05FGHIJ5678K1Z3",
    address: "Station Road (placeholder)",
    stateCode: "UP",
    district: "Bareilly",
    pin: "243001",
    customerType: "distributor",
    expectedVolume: "₹20+ lakh / season",
    businessCategory: "FMCG distribution, adding fireworks",
    documentName: "trade-licence.pdf (placeholder)",
    preferredTransport: "Customer-arranged",
    status: "pending",
    tier: "silver",
    tierDiscountPct: 0,
    customerDiscountPct: 0,
    creditEnabled: false,
    creditLimit: 0,
    creditUsed: 0,
    overdue: false,
    showOutstanding: false,
    accountManager: "Wholesale Desk (placeholder)",
    appliedAt: "2026-07-10T09:30:00.000Z",
    isPlaceholder: true,
  });

  /* --------------------------- Demo orders ------------------------ */
  const demoOrders: Order[] = [
    {
      id: "o-1001",
      orderNumber: "CA-2026-1001",
      userId: "u-retail",
      customerName: "Demo Retail Customer",
      customerPhone: "+91 0000000002",
      customerEmail: "retail@example.com",
      customerType: "retail",
      orderType: "pickup",
      status: "completed",
      items: [
        {
          productId: "p-029", sku: "CA-GFT-002", name: "Family Utsav Pack",
          packKey: "unit", packLabel: "1 pack", unitsPerPack: 1, quantity: 1,
          unitPrice: 1599, lineTotal: 1599, gstRate: 18, hsnCode: "36041000",
        },
        {
          productId: "p-023", sku: "CA-SPK-001", name: "Gold Sparklers 30cm (Box of 10)",
          packKey: "unit", packLabel: "1 box of 10", unitsPerPack: 1, quantity: 4,
          unitPrice: 75, lineTotal: 300, gstRate: 18, hsnCode: "36041000",
        },
      ],
      subtotal: 1899,
      gst: { taxableValue: 1899, cgst: 170.91, sgst: 170.91, igst: 0, total: 341.82 },
      freightNote: "Pickup — no freight",
      freightResponsibility: "included",
      couponCode: undefined,
      discount: 0,
      grandTotal: 2240.82,
      paymentMethod: "upi",
      paymentStatus: "paid",
      pickupSlot: "2026-07-12 11:00–13:00",
      placedAt: "2026-07-10T08:10:00.000Z",
      updatedAt: "2026-07-12T12:15:00.000Z",
      timeline: [
        { status: "new", at: "2026-07-10T08:10:00.000Z" },
        { status: "payment-received", at: "2026-07-10T08:12:00.000Z" },
        { status: "ready-for-pickup", at: "2026-07-11T10:00:00.000Z" },
        { status: "completed", at: "2026-07-12T12:15:00.000Z", note: "Collected at counter" },
      ],
      isPlaceholder: true,
    },
    {
      id: "o-1002",
      orderNumber: "CA-2026-1002",
      userId: "u-wholesale",
      customerName: "Demo Fireworks Store (placeholder)",
      customerPhone: "+91 0000000003",
      customerEmail: "wholesale@example.com",
      customerType: "wholesaler",
      orderType: "transport",
      status: "dispatched",
      items: [
        {
          productId: "p-033", sku: "CA-WHL-001", name: "Sparkler Master Carton (144 Boxes)",
          packKey: "unit", packLabel: "1 carton", unitsPerPack: 1, quantity: 4,
          unitPrice: 6220.8, lineTotal: 24883.2, gstRate: 18, hsnCode: "36041000",
        },
        {
          productId: "p-034", sku: "CA-WHL-002", name: "Anar Master Carton (40 Packs)",
          packKey: "unit", packLabel: "1 carton", unitsPerPack: 1, quantity: 3,
          unitPrice: 7776, lineTotal: 23328, gstRate: 18, hsnCode: "36041000",
        },
      ],
      subtotal: 48211.2,
      gst: { taxableValue: 48211.2, cgst: 4339.01, sgst: 4339.01, igst: 0, total: 8678.02 },
      freightNote: "3 + 4 cartons via approved transporter, LR shared on WhatsApp",
      freightResponsibility: "to-pay",
      transportPreference: "Approved transporter (placeholder)",
      discount: 0,
      grandTotal: 56889.22,
      paymentMethod: "bank-transfer",
      paymentStatus: "paid",
      address: {
        id: "addr-2", label: "Shop", name: "Demo Fireworks Store", phone: "+91 0000000003",
        line1: "Main Bazaar (placeholder)", district: "Nainital",
        stateCode: "UK", stateName: "Uttarakhand", pin: "263139", gstin: "05ABCDE1234F1Z5",
      },
      placedAt: "2026-07-08T11:30:00.000Z",
      updatedAt: "2026-07-14T09:00:00.000Z",
      timeline: [
        { status: "new", at: "2026-07-08T11:30:00.000Z" },
        { status: "payment-received", at: "2026-07-09T10:00:00.000Z", note: "NEFT received" },
        { status: "processing", at: "2026-07-10T09:00:00.000Z" },
        { status: "transport-booked", at: "2026-07-12T15:00:00.000Z", note: "LR no. PLACEHOLDER-4521" },
        { status: "dispatched", at: "2026-07-14T09:00:00.000Z" },
      ],
      isPlaceholder: true,
    },
    {
      id: "o-1003",
      orderNumber: "CA-2026-1003",
      userId: null,
      customerName: "Walk-in Guest (placeholder)",
      customerPhone: "+91 0000000005",
      customerType: "retail",
      orderType: "pickup",
      status: "payment-pending",
      items: [
        {
          productId: "p-030", sku: "CA-GFT-003", name: "Premium Celebration Box",
          packKey: "unit", packLabel: "1 box", unitsPerPack: 1, quantity: 1,
          unitPrice: 6499, lineTotal: 6499, gstRate: 18, hsnCode: "36041000",
        },
      ],
      subtotal: 6499,
      gst: { taxableValue: 6499, cgst: 584.91, sgst: 584.91, igst: 0, total: 1169.82 },
      freightNote: "Pickup — no freight",
      freightResponsibility: "included",
      discount: 0,
      grandTotal: 7668.82,
      paymentMethod: "cash-at-pickup",
      paymentStatus: "pending",
      pickupSlot: "2026-07-18 16:00–18:00",
      placedAt: "2026-07-15T14:00:00.000Z",
      updatedAt: "2026-07-15T14:00:00.000Z",
      timeline: [{ status: "new", at: "2026-07-15T14:00:00.000Z" }],
      isPlaceholder: true,
    },
  ];
  demoOrders.forEach((o) => db.orders.set(o.id, o));

  /* -------------------------- Demo quotes ------------------------- */
  db.quotations.set("q-201", {
    id: "q-201",
    quoteNumber: "CAQ-2026-201",
    userId: null,
    businessName: "Demo Event Planners (placeholder)",
    contactName: "Demo Contact",
    phone: "+91 0000000006",
    email: "events@example.com",
    stateCode: "DL",
    district: "New Delhi",
    items: [
      { productId: "p-037", sku: "CA-EVT-001", name: "Wedding Sky Package", quantity: 2, packKey: "unit" },
      { productId: "p-016", sku: "CA-GRD-008", name: "Rainbow Smoke Set (6 Colours)", quantity: 10, packKey: "unit" },
    ],
    status: "pending",
    message: "Wedding on 25 Nov in NCR — please confirm serviceability and freight.",
    createdAt: "2026-07-13T10:00:00.000Z",
    updatedAt: "2026-07-13T10:00:00.000Z",
    isPlaceholder: true,
  });

  /* ------------------------- Demo enquiries ----------------------- */
  db.enquiries.set("e-1", {
    id: "e-1",
    kind: "wholesale",
    name: "Demo Retailer (placeholder)",
    phone: "+91 0000000007",
    message: "Interested in Diwali carton pricing for Haldwani shop.",
    status: "open",
    createdAt: "2026-07-14T09:00:00.000Z",
    isPlaceholder: true,
  });

  /* ------------------------- Demo reviews ------------------------- */
  const reviews: Review[] = [
    {
      id: "r-1", productId: "p-001",
      authorLabel: "Verified buyer (placeholder)", rating: 5,
      title: "Finale piece of our Diwali",
      body: "Sample review for demonstration — replace with genuine customer reviews. The 120 shots ran the full 90 seconds as described.",
      verified: true, createdAt: "2026-06-20T10:00:00.000Z", status: "approved",
      isPlaceholder: true,
    },
    {
      id: "r-2", productId: "p-009",
      authorLabel: "Verified buyer (placeholder)", rating: 5,
      title: "Exactly like childhood anars",
      body: "Sample review for demonstration — replace with genuine customer reviews. Good height and long burn.",
      verified: true, createdAt: "2026-06-25T10:00:00.000Z", status: "approved",
      isPlaceholder: true,
    },
    {
      id: "r-3", productId: "p-001",
      authorLabel: "Verified buyer (placeholder)", rating: 4,
      title: "Great show, plan the space",
      body: "Sample review for demonstration — replace with genuine customer reviews. Needs a genuinely open area, as the listing says.",
      verified: true, createdAt: "2026-07-01T10:00:00.000Z", status: "approved",
      isPlaceholder: true,
    },
  ];
  reviews.forEach((r) => db.reviews.set(r.id, r));

  return db;
}

export function getDb(): Db {
  if (!globalThis.__caDb) globalThis.__caDb = seed();
  return globalThis.__caDb;
}

/* ---------------------------- Helpers ------------------------------ */

export function nextOrderNumber(): string {
  const db = getDb();
  db.counters.order += 1;
  return `CA-2026-${db.counters.order}`;
}

export function nextQuoteNumber(): string {
  const db = getDb();
  db.counters.quote += 1;
  return `CAQ-2026-${db.counters.quote}`;
}

export function findUserByEmail(email: string): User | undefined {
  return [...getDb().users.values()].find(
    (u) => u.email.toLowerCase() === email.toLowerCase(),
  );
}

export function listOrdersForUser(userId: string): Order[] {
  return [...getDb().orders.values()]
    .filter((o) => o.userId === userId)
    .sort((a, b) => b.placedAt.localeCompare(a.placedAt));
}

export function findOrderByNumber(orderNumber: string): Order | undefined {
  return [...getDb().orders.values()].find(
    (o) => o.orderNumber.toLowerCase() === orderNumber.toLowerCase(),
  );
}

export function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
  actor: string,
  note?: string,
): Order | undefined {
  const db = getDb();
  const order = db.orders.get(orderId);
  if (!order) return undefined;
  order.status = status;
  order.updatedAt = new Date().toISOString();
  order.timeline.push({ status, at: order.updatedAt, note });
  audit(actor, "order.status", order.orderNumber, `→ ${status}${note ? ` (${note})` : ""}`);
  return order;
}

export function approvedReviewsForProduct(productId: string): Review[] {
  return [...getDb().reviews.values()]
    .filter((r) => r.productId === productId && r.status === "approved")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function audit(actor: string, action: string, entity: string, detail: string): void {
  const db = getDb();
  db.auditLog.unshift({
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    actor,
    action,
    entity,
    detail,
    at: new Date().toISOString(),
  });
  if (db.auditLog.length > 500) db.auditLog.pop();
}

export function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}
