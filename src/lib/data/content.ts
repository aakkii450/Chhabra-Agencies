import type {
  Announcement,
  BudgetRange,
  ComboPack,
  Faq,
  HeroBanner,
  Occasion,
  Testimonial,
} from "@/lib/types";

/* -------------------------- Announcements ------------------------ */

export const ANNOUNCEMENTS: Announcement[] = [
  { id: "a1", message: "Wholesale prices available for approved buyers", href: "/wholesale", active: true },
  { id: "a2", message: "Direct supply from leading Sivakasi manufacturers", href: "/about", active: true },
  { id: "a3", message: "Diwali advance bookings now open", href: "/diwali-booking", active: true },
  { id: "a4", message: "Pickup available from Gadarpur, Uttarakhand", href: "/store-location", active: true },
  { id: "a5", message: "Bulk order assistance available on WhatsApp", active: true },
  { id: "a6", message: "GST invoices available on all orders", href: "/faq", active: true },
  { id: "a7", message: "Freight and transport terms depend on location", href: "/policies/shipping", active: true },
];

/* ---------------------------- Hero ------------------------------- */

export const HERO_BANNERS: HeroBanner[] = [
  {
    id: "h1",
    headline: "Wholesale Fireworks. Trusted Since 1990.",
    supporting:
      "Direct sourcing, competitive pricing and dependable supply for wholesalers and distributors.",
    image: "/img/hero/hero-wholesale.svg",
    primaryCta: { label: "Explore Wholesale", href: "/wholesale" },
    secondaryCta: { label: "Request Price List", href: "/wholesale#price-list" },
    theme: "wholesale",
    active: true,
  },
  {
    id: "h2",
    headline: "Make Every Celebration Spectacular",
    supporting:
      "Discover premium fireworks for Diwali, weddings, festivals and special events.",
    image: "/img/hero/hero-celebration.svg",
    primaryCta: { label: "Shop Collections", href: "/collections/diwali-best-sellers" },
    secondaryCta: { label: "Browse Gift Packs", href: "/category/gift-packs" },
    theme: "celebration",
    active: true,
  },
  {
    id: "h3",
    headline: "Direct Supply from Sivakasi Manufacturers",
    supporting: "Carefully selected products, consistent quality and bulk-order support.",
    image: "/img/hero/hero-sourcing.svg",
    primaryCta: { label: "View Products", href: "/products" },
    secondaryCta: { label: "Contact Wholesale Team", href: "/contact?topic=wholesale" },
    theme: "sourcing",
    active: true,
  },
  {
    id: "h4",
    headline: "Diwali Advance Booking",
    supporting: "Reserve popular items and combination packs before seasonal demand peaks.",
    image: "/img/hero/hero-diwali.svg",
    primaryCta: { label: "Book Early", href: "/diwali-booking" },
    secondaryCta: { label: "WhatsApp Us", href: "#whatsapp-diwali" },
    theme: "diwali",
    active: true,
  },
];

/* ---------------------------- Budgets ---------------------------- */

export const BUDGET_RANGES: BudgetRange[] = [
  { id: "b1", label: "Under ₹500", min: 0, max: 500, description: "Sparklers, chakkars, bijli and pocket-friendly classics", editable: true },
  { id: "b2", label: "₹500 – ₹1,500", min: 500, max: 1500, description: "Anars, fountains, rockets and starter packs", editable: true },
  { id: "b3", label: "₹1,500 – ₹5,000", min: 1500, max: 5000, description: "Family packs, multi-shot cakes and garlands", editable: true },
  { id: "b4", label: "₹5,000 – ₹15,000", min: 5000, max: 15000, description: "Premium boxes, wedding packages and event sets", editable: true },
  { id: "b5", label: "Premium Celebration Packs", min: 5000, max: null, description: "Display-grade boxes and curated event packages", editable: true },
  { id: "b6", label: "Bulk Wholesale Orders", min: 25000, max: null, description: "Cartons, case packs and distributor lots", editable: true },
];

/* ---------------------------- Combos ------------------------------ */

export const COMBO_PACKS: ComboPack[] = [
  {
    id: "cb1", slug: "kids-joy-pack", name: "Kids Joy Pack", tier: "kids",
    productCount: 22, idealGroupSize: "2–4 children (supervised)",
    celebrationDuration: "≈ 30–40 minutes", retailPrice: 499, mrp: 750,
    wholesaleEligible: true, savingsPct: 33, stock: 380,
    image: "/img/products/kids-joy-pack.svg",
    contents: ["Sparklers", "Colour matches", "Pencils", "Small chakkars", "Smoke pots"],
    isPlaceholder: true,
  },
  {
    id: "cb2", slug: "family-utsav-pack", name: "Family Utsav Pack", tier: "family",
    productCount: 45, idealGroupSize: "6–10 people",
    celebrationDuration: "≈ 90 minutes", retailPrice: 1599, mrp: 2400,
    wholesaleEligible: true, savingsPct: 33, stock: 290,
    image: "/img/products/family-utsav-pack.svg",
    contents: ["Anars", "Chakkars", "Sparklers", "Small cakes", "Rockets", "Garland"],
    isPlaceholder: true,
  },
  {
    id: "cb3", slug: "premium-celebration-box", name: "Premium Celebration Box", tier: "premium",
    productCount: 28, idealGroupSize: "10–20 people",
    celebrationDuration: "≈ 70 minutes", retailPrice: 6499, mrp: 9500,
    wholesaleEligible: true, savingsPct: 32, stock: 64,
    image: "/img/products/premium-celebration-box.svg",
    contents: ["100-shot cakes", "Peacock shells", "XL fountains", "Electric sparklers"],
    isPlaceholder: true,
  },
  {
    id: "cb4", slug: "budget-dhamaka-box", name: "Budget Dhamaka Box", tier: "family",
    productCount: 30, idealGroupSize: "4–6 people",
    celebrationDuration: "≈ 45 minutes", retailPrice: 949, mrp: 1500,
    wholesaleEligible: true, savingsPct: 37, stock: 540,
    image: "/img/products/budget-dhamaka-box.svg",
    contents: ["Sparklers", "Chakkars", "Anars", "Bijli", "2 small cakes"],
    isPlaceholder: true,
  },
  {
    id: "cb5", slug: "wholesale-carton-sparklers", name: "Sparkler Master Carton", tier: "wholesale",
    productCount: 144, idealGroupSize: "Retail counter stock",
    celebrationDuration: "Season stock", retailPrice: 10800, mrp: 15840,
    wholesaleEligible: true, savingsPct: 32, stock: 85,
    image: "/img/products/wholesale-carton-sparklers.svg",
    contents: ["144 × boxes of 30cm gold sparklers"],
    isPlaceholder: true,
  },
];

/* --------------------------- Occasions ---------------------------- */

export const OCCASIONS: Occasion[] = [
  {
    slug: "diwali", name: "Diwali",
    headline: "The festival of lights, done right",
    description: "Anars, sparklers, cakes and combos for the biggest night of the year.",
    image: "/img/occasions/diwali.svg", ctaLabel: "Shop Diwali", href: "/collections/diwali-specials",
  },
  {
    slug: "wedding", name: "Weddings",
    headline: "Baraat to finale, fully planned",
    description: "Electric sparklers, colour smoke, garlands and premium sky pieces.",
    image: "/img/occasions/wedding.svg", ctaLabel: "Wedding Range", href: "/wedding-fireworks",
  },
  {
    slug: "corporate", name: "Corporate Events",
    headline: "Professional displays with GST billing",
    description: "Stage fountains, branded gift hampers and event support.",
    image: "/img/occasions/corporate.svg", ctaLabel: "Corporate Orders", href: "/corporate-orders",
  },
  {
    slug: "festivals", name: "Festivals",
    headline: "Dussehra, Chhath, Gurpurab & more",
    description: "Festival packages sized for committees and communities.",
    image: "/img/occasions/festivals.svg", ctaLabel: "Festival Packs", href: "/category/events",
  },
  {
    slug: "birthday", name: "Birthdays",
    headline: "Small sparkle, big smiles",
    description: "Low-noise fountains, sparklers and smoke colours for parties.",
    image: "/img/occasions/birthday.svg", ctaLabel: "Party Picks", href: "/collections/low-noise",
  },
  {
    slug: "religious", name: "Religious Celebrations",
    headline: "Mandir utsav and processions",
    description: "Garlands, anars and traditional items for religious functions.",
    image: "/img/occasions/religious.svg", ctaLabel: "Browse Range", href: "/category/sound-fireworks",
  },
  {
    slug: "reselling", name: "Retail Reselling",
    headline: "Stock your counter for the season",
    description: "Fast-moving cartons and case packs with healthy retail margins.",
    image: "/img/occasions/reselling.svg", ctaLabel: "Wholesale Cartons", href: "/category/wholesale",
  },
  {
    slug: "distribution", name: "Wholesale Distribution",
    headline: "Territory-scale supply, one source",
    description: "Distributor packs, pallet deals and transport assistance.",
    image: "/img/occasions/distribution.svg", ctaLabel: "Distributor Deals", href: "/wholesale",
  },
];

/* ------------------------------ FAQs ------------------------------ */

export const FAQS: Faq[] = [
  {
    id: "f1", topic: "Wholesale",
    question: "How do I register as a wholesale buyer?",
    answer:
      "Submit the wholesale application with your business details, GSTIN and a business document. Our team verifies and approves accounts, usually within 1–2 working days. Once approved you'll see wholesale prices and carton quantities when logged in.",
  },
  {
    id: "f2", topic: "Wholesale",
    question: "What is the minimum order quantity for wholesale?",
    answer:
      "Wholesale MOQs are set per product (typically one carton) and per state (a minimum order value applies, e.g. ₹25,000 within Uttarakhand). The exact minimum for your location is shown after you select your state.",
  },
  {
    id: "f3", topic: "Payments",
    question: "Which payment methods do you accept?",
    answer:
      "UPI, cards, net banking (via Razorpay when enabled), direct bank transfer, payment links and cash at pickup. Wholesale orders are on advance payment by default; credit terms exist only for accounts specifically approved by the administrator.",
  },
  {
    id: "f4", topic: "Payments",
    question: "Do you provide GST invoices?",
    answer:
      "Yes. Every order receives a GST invoice with HSN code 36041000. Add your GSTIN at checkout (or in your wholesale profile) for input credit.",
  },
  {
    id: "f5", topic: "Availability",
    question: "How do I check if products are available for my area?",
    answer:
      "Select your state, district and PIN in the location selector. The site then shows product availability, pickup/transport options and whether online checkout or a quotation flow applies to your area.",
  },
  {
    id: "f6", topic: "Pickup",
    question: "Can I pick up my order from Gadarpur?",
    answer:
      "Yes — retail and wholesale pickup is available from our licensed godown in Gadarpur, Uttarakhand during business hours. Choose 'Retail Pickup' at checkout and we'll confirm a pickup slot.",
  },
  {
    id: "f7", topic: "Freight",
    question: "Who pays for freight and transport?",
    answer:
      "Unless agreed otherwise, wholesale consignments travel through approved transporters on a freight to-pay basis (customer pays the transporter) or customer-arranged transport. Exact terms are confirmed on your order or quotation.",
  },
  {
    id: "f8", topic: "Transport",
    question: "How are wholesale orders dispatched?",
    answer:
      "Through approved transporters experienced with Class 7 explosive-licensed cargo. We book, share LR details and coordinate until delivery at the transporter's godown in your town.",
  },
  {
    id: "f9", topic: "Orders",
    question: "Can I cancel my order?",
    answer:
      "Orders can be cancelled before dispatch (before pickup-ready status for pickup orders). Advance payments for cancelled orders are refunded per our cancellation policy; season-booking advances may have specific terms noted at booking.",
  },
  {
    id: "f10", topic: "Orders",
    question: "What if my package arrives damaged?",
    answer:
      "Note the damage on the transporter's delivery record, photograph the cartons before opening, and report it to us within 48 hours on WhatsApp. Verified transit damage is settled via replacement or credit as per policy.",
  },
  {
    id: "f11", topic: "Seasonal",
    question: "When should I place my Diwali order?",
    answer:
      "Wholesale buyers should book by early September for full-range availability. Retail advance bookings run until stocks last; popular combos sell out 2–3 weeks before Diwali.",
  },
  {
    id: "f12", topic: "Legal",
    question: "Why can't I checkout for my state?",
    answer:
      "Fireworks are regulated, and rules differ by state and season. Where dispatch isn't currently enabled or permitted, checkout is disabled and we offer pickup from Gadarpur or an enquiry/quotation flow instead. We never promise delivery where it isn't legally serviceable.",
  },
  {
    id: "f13", topic: "Safety",
    question: "Are your products safe?",
    answer:
      "We stock products from established Sivakasi manufacturers and store them in a licensed facility. Fireworks remain hazardous by nature: follow the safety instructions on each product page and our Safety Guide, and always supervise children.",
  },
];

/* -------------------------- Testimonials -------------------------- */

/**
 * ⚠️ PLACEHOLDER TESTIMONIALS — clearly labelled sample content, not real
 * customers. Replace via the admin content manager with verified reviews.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Consistent quality carton after carton, and dispatch timing we can plan our season around. [Sample testimonial — replace with a verified review]",
    authorLabel: "Fireworks Retailer (placeholder)",
    customerType: "Wholesale buyer",
    location: "Kumaon region",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "t2",
    quote:
      "The family pack sorted our whole Diwali evening — good mix, clear instructions, fair price. [Sample testimonial — replace with a verified review]",
    authorLabel: "Retail Customer (placeholder)",
    customerType: "Retail buyer",
    location: "Udham Singh Nagar",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "t3",
    quote:
      "They planned our wedding fireworks end to end, including timing the baraat garland. [Sample testimonial — replace with a verified review]",
    authorLabel: "Event Buyer (placeholder)",
    customerType: "Wedding order",
    location: "Rudrapur",
    rating: 4,
    isPlaceholder: true,
  },
  {
    id: "t4",
    quote:
      "GST billing is clean and the price list is honest — makes reordering simple. [Sample testimonial — replace with a verified review]",
    authorLabel: "Distributor (placeholder)",
    customerType: "Distributor account",
    location: "Uttarakhand",
    rating: 5,
    isPlaceholder: true,
  },
];

/* ----------------------------- Trust ------------------------------ */

export const TRUST_POINTS = [
  { title: "Established in 1990", detail: "Three decades of festival seasons served from Gadarpur." },
  { title: "Direct manufacturer sourcing", detail: "Selected Sivakasi units, checked lot by lot." },
  { title: "Wholesale & retail supply", detail: "From single gift boxes to distributor pallets." },
  { title: "Licensed storage facility", detail: "Compliant godown with controlled, dry storage." },
  { title: "GST billing", detail: "Proper invoices with HSN 36041000 on every order." },
  { title: "Carefully selected products", detail: "We stock what performs, not everything made." },
  { title: "Bulk-order support", detail: "Carton pricing, transport booking and season planning." },
  { title: "Family-run business", detail: "Second-generation owners, personally accountable." },
  { title: "Pickup & transport assistance", detail: "Collect at Gadarpur or dispatch via approved transporters." },
  { title: "Dedicated support", detail: "WhatsApp-first help before, during and after your order." },
] as const;

export const SAFETY_POINTS = [
  { title: "Adult supervision", detail: "Children must never handle fireworks alone — an adult lights, a child watches." },
  { title: "Outdoor use only", detail: "Open ground, clear of buildings, vehicles, wires and dry vegetation." },
  { title: "Safe distance", detail: "Respect the viewing distance on each product — bigger pieces need 25–50 metres." },
  { title: "Water & sand ready", detail: "Keep a filled bucket of water and sand beside the lighting area, always." },
  { title: "Read the label", detail: "Every product carries its own lighting instructions — read before lighting." },
  { title: "Follow local rules", detail: "Timings and product rules vary by city and season; follow local authority directions." },
  { title: "Proper storage", detail: "Cool, dry, locked storage away from heat sources until the moment of use." },
  { title: "Reject damaged pieces", detail: "Never light torn, damp or damaged fireworks — soak them in water and discard." },
] as const;
