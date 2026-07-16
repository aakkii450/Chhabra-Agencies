/**
 * Core domain types for the Chhabra Agencies fireworks commerce platform.
 *
 * These types mirror the PostgreSQL/Supabase schema in `db/schema.sql` so the
 * in-memory demo data layer can be swapped for a real database without
 * touching the UI layer.
 */

/* ------------------------------------------------------------------ */
/* Customers & location                                                */
/* ------------------------------------------------------------------ */

export type CustomerType = "retail" | "wholesaler" | "distributor" | "event";

export type FulfilmentMode = "pickup" | "delivery";

export interface LocationSelection {
  stateCode: string;
  stateName: string;
  district: string;
  pin: string;
  fulfilment: FulfilmentMode;
  customerType: CustomerType;
}

/** Admin-configured serviceability rule for a state. */
export interface ServiceabilityRule {
  stateCode: string;
  stateName: string;
  /** Products may be browsed, but nothing can be ordered when false. */
  serviceable: boolean;
  /** Online checkout (payment) permitted for retail orders. */
  retailCheckoutEnabled: boolean;
  /** Online checkout permitted for wholesale orders. */
  wholesaleCheckoutEnabled: boolean;
  pickupAvailable: boolean;
  transportAvailable: boolean;
  /** Force enquiry/quotation flow instead of checkout. */
  quotationOnly: boolean;
  minOrderRetail: number;
  minOrderWholesale: number;
  dispatchEstimate: string;
  freightNote: string;
  notes?: string;
}

/* ------------------------------------------------------------------ */
/* Catalogue                                                           */
/* ------------------------------------------------------------------ */

export interface Subcategory {
  slug: string;
  name: string;
  description?: string;
}

export interface Category {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  subcategories: Subcategory[];
  featured?: boolean;
}

export interface Brand {
  slug: string;
  name: string;
  origin: string;
  logo: string;
  isPlaceholder: boolean;
}

export type ProductBadge =
  | "new"
  | "popular"
  | "best-seller"
  | "low-noise"
  | "premium"
  | "clearance"
  | "wholesale-only"
  | "demo-video";

export type NoiseLevel = "silent" | "low" | "medium" | "high" | "very-high";

export type PackKey = "unit" | "packet" | "box" | "carton";

export interface PackSize {
  key: PackKey;
  label: string;
  /** Number of base units contained in this pack. */
  units: number;
  /** Optional % discount off the per-unit price when buying this pack. */
  discountPct?: number;
}

export interface ProductEffects {
  colours: string[];
  effectType: string;
  shotCount?: number;
  durationSeconds?: number;
  heightMetres?: number;
  noiseLevel: NoiseLevel;
  viewingDistanceMetres: number;
  occasions: string[];
}

export interface ProductTechnical {
  manufacturer: string;
  packQuantity: number;
  cartonQuantity: number;
  grossWeightKg: number;
  netWeightKg?: number;
  dimensionsCm?: string;
  storage: string;
}

export interface ProductSafety {
  outdoorOnly: boolean;
  minAge: number;
  adultSupervision: boolean;
  instructions: string[];
  storagePrecautions: string[];
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brandSlug: string;
  categorySlug: string;
  subcategorySlug: string;
  shortDescription: string;
  description: string;
  /** Maximum retail price printed on the pack (₹, per unit). */
  mrp: number;
  /** Selling price for retail customers (₹, per unit). */
  retailPrice: number;
  /** Base wholesale price (₹, per unit) — only shown to approved accounts. */
  wholesalePrice: number;
  gstRate: number;
  hsnCode: string;
  /** Minimum order quantity in base units for retail. */
  moqRetail: number;
  /** Minimum order quantity in base units for wholesale. */
  moqWholesale: number;
  unitLabel: string;
  packSizes: PackSize[];
  stock: number;
  lowStockThreshold: number;
  badges: ProductBadge[];
  images: string[];
  hoverImage?: string;
  videoUrl?: string;
  videoPoster?: string;
  effects: ProductEffects;
  technical: ProductTechnical;
  safety: ProductSafety;
  wholesaleOnly: boolean;
  featured: boolean;
  rating: number;
  reviewCount: number;
  /** State codes where the product may be sold, or "all". */
  availability: "all" | string[];
  collections: string[];
  createdAt: string;
  soldCount: number;
  isPlaceholder: true;
}

export interface CollectionDef {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  /** Predicate is defined in the catalog module; this holds metadata only. */
  featuredOnHome?: boolean;
}

export interface ComboPack {
  id: string;
  slug: string;
  name: string;
  tier: "kids" | "family" | "premium" | "wholesale";
  productCount: number;
  idealGroupSize: string;
  celebrationDuration: string;
  retailPrice: number;
  mrp: number;
  wholesaleEligible: boolean;
  savingsPct: number;
  stock: number;
  image: string;
  contents: string[];
  isPlaceholder: true;
}

export interface BudgetRange {
  id: string;
  label: string;
  min: number;
  max: number | null;
  description: string;
  /** Editable from the admin panel (content settings). */
  editable: true;
}

export interface Occasion {
  slug: string;
  name: string;
  headline: string;
  description: string;
  image: string;
  ctaLabel: string;
  href: string;
}

/* ------------------------------------------------------------------ */
/* Cart, enquiry, orders                                               */
/* ------------------------------------------------------------------ */

export interface CartLine {
  productId: string;
  packKey: PackKey;
  quantity: number;
  addedAt: string;
}

export interface EnquiryLine {
  productId: string;
  packKey: PackKey;
  quantity: number;
  note?: string;
  addedAt: string;
}

export type OrderStatus =
  | "new"
  | "payment-pending"
  | "payment-received"
  | "processing"
  | "ready-for-pickup"
  | "transport-booked"
  | "dispatched"
  | "delivered"
  | "completed"
  | "cancelled"
  | "on-hold";

export type OrderType =
  | "retail"
  | "wholesale"
  | "pickup"
  | "transport"
  | "quotation";

export type PaymentMethod =
  | "upi"
  | "razorpay"
  | "card"
  | "netbanking"
  | "bank-transfer"
  | "payment-link"
  | "cash-at-pickup"
  | "approved-credit";

export type PaymentStatus = "pending" | "paid" | "partial" | "refunded" | "failed";

export interface OrderItem {
  productId: string;
  sku: string;
  name: string;
  packKey: PackKey;
  packLabel: string;
  unitsPerPack: number;
  quantity: number;
  /** Server-verified unit price at order time (₹). */
  unitPrice: number;
  lineTotal: number;
  gstRate: number;
  hsnCode: string;
}

export interface GstBreakup {
  taxableValue: number;
  cgst: number;
  sgst: number;
  igst: number;
  total: number;
}

export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  district: string;
  stateCode: string;
  stateName: string;
  pin: string;
  gstin?: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string | null;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerType: CustomerType;
  orderType: OrderType;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  gst: GstBreakup;
  freightNote: string;
  freightResponsibility: "customer" | "to-pay" | "included" | "tbd";
  transportPreference?: string;
  couponCode?: string;
  discount: number;
  grandTotal: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  address?: Address;
  pickupSlot?: string;
  notes?: string;
  placedAt: string;
  updatedAt: string;
  timeline: { status: OrderStatus; at: string; note?: string }[];
  isPlaceholder?: boolean;
}

export interface Quotation {
  id: string;
  quoteNumber: string;
  userId: string | null;
  businessName: string;
  contactName: string;
  phone: string;
  email?: string;
  stateCode: string;
  district: string;
  items: { productId: string; sku: string; name: string; quantity: number; packKey: PackKey; quotedUnitPrice?: number }[];
  status: "pending" | "quoted" | "accepted" | "converted" | "expired" | "rejected";
  freightNote?: string;
  validUntil?: string;
  paymentTerms?: string;
  message?: string;
  createdAt: string;
  updatedAt: string;
  isPlaceholder?: boolean;
}

/* ------------------------------------------------------------------ */
/* Users & wholesale                                                   */
/* ------------------------------------------------------------------ */

export type UserRole = "retail" | "wholesale" | "admin";

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  phone: string;
  role: UserRole;
  addresses: Address[];
  createdAt: string;
  isPlaceholder?: boolean;
}

export type WholesaleTier = "silver" | "gold" | "platinum";

export interface WholesaleProfile {
  userId: string;
  businessName: string;
  contactPerson: string;
  mobile: string;
  whatsapp: string;
  email: string;
  gstin: string;
  address: string;
  stateCode: string;
  district: string;
  pin: string;
  customerType: CustomerType;
  expectedVolume: string;
  businessCategory: string;
  documentName?: string;
  preferredTransport: string;
  status: "pending" | "approved" | "rejected" | "blocked";
  tier: WholesaleTier;
  /** Extra % discount off wholesale price for this tier/customer. */
  tierDiscountPct: number;
  customerDiscountPct: number;
  creditEnabled: boolean;
  creditLimit: number;
  creditUsed: number;
  creditDueDate?: string;
  overdue: boolean;
  showOutstanding: boolean;
  accountManager: string;
  internalNotes?: string;
  appliedAt: string;
  reviewedAt?: string;
  isPlaceholder?: boolean;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

export interface HeroBanner {
  id: string;
  headline: string;
  supporting: string;
  image: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  theme: "wholesale" | "celebration" | "sourcing" | "diwali";
  active: boolean;
}

export interface Announcement {
  id: string;
  message: string;
  href?: string;
  active: boolean;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  topic: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorLabel: string;
  customerType: string;
  location: string;
  rating: number;
  isPlaceholder: true;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  author: string;
  publishedAt: string;
  tags: string[];
  readMinutes: number;
}

export interface Review {
  id: string;
  productId: string;
  authorLabel: string;
  rating: number;
  title: string;
  body: string;
  verified: boolean;
  createdAt: string;
  status: "pending" | "approved" | "rejected";
  isPlaceholder: true;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  action: string;
  entity: string;
  detail: string;
  at: string;
}

export interface EnquiryTicket {
  id: string;
  kind: "product" | "wholesale" | "price-list" | "callback" | "contact" | "newsletter";
  name: string;
  phone?: string;
  email?: string;
  message: string;
  status: "open" | "in-progress" | "closed";
  createdAt: string;
  isPlaceholder?: boolean;
}
