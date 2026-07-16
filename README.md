# Chhabra Agencies — Fireworks Commerce Platform

A premium wholesale + retail fireworks commerce platform for **Chhabra Agencies**,
Gadarpur, Uttarakhand (est. 1990). Built with Next.js 16, TypeScript and
Tailwind CSS 4 — dark, festive, fast, and designed for the realities of the
Indian fireworks trade: serviceability rules, GST invoicing, advance-payment
wholesale, quotations, approved transporters and Diwali advance booking.

> ⚠️ **Demo data notice** — every product, price, image, review, testimonial,
> phone number and licence detail in this repository is a clearly-labelled
> **placeholder**. Replace them with verified business data before launch.

---

## Feature map

| Area | What's included |
| --- | --- |
| **Storefront** | 17-section homepage (hero slider, category tiles, trending collections, new arrivals, wholesale deals, budget shop, Diwali combos, occasions, brands, demo videos, trust, reviews, safety, CTA, FAQ), sticky header with rotating announcements, image-supported mega menu, mobile drawer nav |
| **Location engine** | First-visit modal (state / district / PIN / pickup vs delivery / buyer type), per-state serviceability rules, checkout gating, quotation-first states, cart-clear warning on state change |
| **Catalogue** | 38 demo products across 7 categories & 34 subcategories, 12 collections (explicit + derived), filters (price, brand, occasion, noise, shots, colour, pack, stock, badges), 8 sort orders, synonym + typo-tolerant search (anar/chakri/phuljhari…) with suggestions, recents & popular |
| **Product page** | Gallery with hover-zoom + video slot, badges, retail/MRP/wholesale pricing, GST + HSN, pack sizes (unit/packet/box/carton with discounts), MOQ, stock, location availability, 6 info tabs, moderated reviews, FBT/related/similar-price/recently-viewed rows |
| **Commerce** | Cart, enquiry basket, quotation requests, 5 checkout flows (retail / wholesale / quotation / pickup / transport), coupons, order confirmation with GST breakup, printable GST invoice, order tracking (order # + phone) |
| **Wholesale portal** | Application form (GSTIN-validated, document upload field), admin approval workflow, tiers (Silver/Gold/Platinum) + customer-specific discounts, slab price list CSV, **advance-payment default** with admin-only credit (limit, due date, overdue blocking) |
| **Accounts** | Signed-cookie sessions (scrypt passwords), retail dashboard (orders, reorder, invoices, addresses, wishlist), wholesale dashboard (credit, quotes, account manager) |
| **Admin** | Overview KPIs (orders, sales, approvals, low stock, location demand…), order status pipeline (11 statuses), product table + CSV export, wholesale approval/tier/credit controls, quotation inbox, enquiry + review moderation, content manager view, audit log |
| **Tally / accounting** | CSV exports: sales register (line-level CGST/SGST/IGST), GST invoice summary, customer outstanding, product master, audit log — modular for later direct Tally integration |
| **WhatsApp** | Floating button + pre-filled deep links for product enquiry (name, SKU, qty, URL, location, buyer type), wholesale help, price list, cart help, order status, payment confirmation, Diwali & wedding enquiries |
| **SEO** | Per-page metadata + canonical + OG/Twitter, JSON-LD (Organization, LocalBusiness/Store, Product, Breadcrumb, FAQ, BlogPosting), sitemap.xml, robots.txt, clean URLs |
| **Security** | Server-side price/order verification (browser prices never trusted), serviceability enforcement in APIs, HMAC sessions, role-guarded admin, rate limiting, input validation (PIN/GSTIN/phone), Razorpay signature verification, audit logging |

## Tech stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript 5**
- **Tailwind CSS 4** with custom design tokens (`src/app/globals.css`)
- **lucide-react** icons, **Vitest** unit tests
- Demo persistence: in-memory server store (`src/lib/server/store.ts`)
- Production database: **PostgreSQL / Supabase** — full schema in [`db/schema.sql`](db/schema.sql)
- Payments: **Razorpay-ready** (`src/lib/razorpay.ts`, activates via env keys)
- Media: local SVG placeholders now, **Cloudinary-ready** (`next.config.ts` remotePatterns)

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # vitest unit tests (pricing, search, serviceability, exports)
npm run build      # production build (119 routes)
npm run placeholders  # regenerate SVG placeholder artwork
```

No configuration is required for demo mode. For integrations copy
[`.env.example`](.env.example) to `.env.local` and fill what you need.

### Demo accounts (placeholders)

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@chhabraagencies.example` | `Admin@1990` |
| Retail | `retail@example.com` | `Retail@123` |
| Wholesale (approved, Gold tier, credit demo) | `wholesale@example.com` | `Wholesale@123` |
| Wholesale (pending approval) | `applicant@example.com` | `Applicant@123` |

Demo order for tracking: `CA-2026-1001` with phone `0000000002`.
Demo coupons: `DIWALI5` (5% over ₹1,000), `WELCOME100` (₹100 over ₹750).

> The demo store is **in-memory** — orders/applications reset on server
> restart. That is intentional for the placeholder phase; connect the database
> to persist.

## Project structure

```
db/schema.sql               PostgreSQL/Supabase schema (mirrors src/lib/types.ts)
scripts/generate-placeholders.mjs   Deterministic SVG placeholder art generator
src/
  app/                      Routes (App Router)
    api/                    orders, quotes, enquiries, reviews, auth, track,
                            invoice, razorpay, wholesale, admin, exports
    admin/                  Dashboard: overview, orders, products, wholesale,
                            quotes, enquiries, content, exports
    account/                Retail + wholesale customer dashboards
    category/[slug]  collections/[slug]  product/[slug]  search
    cart  checkout  enquiry  quote  wholesale  policies/[slug]  blog …
  components/               ui / layout / home / product / pdp / catalog /
                            account / admin / wholesale / location / events
  lib/
    types.ts constants.ts utils.ts        Domain types & helpers
    pricing.ts                            Server-authoritative pricing, GST, credit gate
    serviceability.ts                     Per-state legal/serviceability rules
    search.ts                             Synonyms + typo tolerance
    catalog.ts catalog-params.ts          Filtering, sorting, faceting
    whatsapp.ts payments.ts razorpay.ts seo.tsx nav.ts rate-limit.ts
    auth/                                 Sessions (HMAC cookie) + scrypt passwords
    exports/tally.ts                      Tally-compatible CSV builders
    data/                                 Seed data (products, categories, collections,
                                          brands, content, blog, policies)
    server/store.ts                       In-memory demo DB (swap for Supabase)
  store/StoreProvider.tsx   Client store: location, cart, wishlist, enquiry
tests/                      Vitest suites
```

## Going live — replacement checklist

1. **Business facts** — real phone/WhatsApp/email, exact address & map pin,
   store timings and licence numbers (`src/lib/constants.ts`, `.env.local`).
2. **Catalogue** — real products, photography and demo videos (admin/CSV);
   remove `isPlaceholder` flags as data is verified.
3. **Serviceability** — review every state in `src/lib/serviceability.ts`
   (or the `serviceability_rules` table) with your transporter and legal
   guidance. Defaults are deliberately conservative.
4. **Database** — apply `db/schema.sql` to Supabase/Postgres, enable RLS,
   then replace `src/lib/server/store.ts` internals with real queries.
5. **Payments** — set Razorpay keys; verify the webhook secret path.
6. **Policies** — legal review of all six policy documents (placeholders).
7. **Reviews/testimonials** — replace labelled samples with verified ones.
8. **AUTH_SECRET** — set a strong random value (sessions are signed with it).

## Deployment

**Vercel (recommended):** push to GitHub → import the repo → set env vars from
`.env.example` → deploy. The build is fully static-friendly (119 routes,
dynamic admin/API on demand). Set `NEXT_PUBLIC_SITE_URL` to the real domain so
canonical URLs, sitemap and OG tags are correct.

**Self-hosted:** `npm run build && npm start` behind Nginx/Caddy with HTTPS.
For multi-instance deployments move rate limiting to Upstash Redis (env keys
provided) and use the database instead of the in-memory store.

## Tally integration

CSV exports (admin → Exports) are structured for Tally import conventions:
voucher/order reference, HSN 36041000, taxable value, CGST/SGST/IGST split,
payment status, customer outstanding and transport details. The builders in
`src/lib/exports/tally.ts` are pure functions — a direct Tally XML/ODBC bridge
can be added behind the same interfaces (see `TALLY_INTEGRATION_URL` in env).

## Design credits & originality

Visual system, copy, placeholder artwork, product data and code are original
to this project. The UX draws inspiration from leading fireworks e-commerce
patterns (location gating, mega menus, quick-add cards, wholesale messaging)
without copying any brand's assets, content or code.
