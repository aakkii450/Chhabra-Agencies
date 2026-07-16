-- ============================================================================
-- Chhabra Agencies — PostgreSQL / Supabase schema
-- ----------------------------------------------------------------------------
-- Mirrors the TypeScript domain types in src/lib/types.ts. The demo runs on an
-- in-memory store (src/lib/server/store.ts); connect this schema and replace
-- the store's function bodies with queries to go live.
--
-- On Supabase: auth.users provides authentication; public.profiles extends it.
-- Enable RLS on every table (policies sketched at the bottom).
-- ============================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------- enums ----
create type user_role        as enum ('retail', 'wholesale', 'admin');
create type customer_type    as enum ('retail', 'wholesaler', 'distributor', 'event');
create type fulfilment_mode  as enum ('pickup', 'delivery');
create type wholesale_status as enum ('pending', 'approved', 'rejected', 'blocked');
create type wholesale_tier   as enum ('silver', 'gold', 'platinum');
create type order_type       as enum ('retail', 'wholesale', 'pickup', 'transport', 'quotation');
create type order_status     as enum ('new','payment-pending','payment-received','processing',
                                      'ready-for-pickup','transport-booked','dispatched',
                                      'delivered','completed','cancelled','on-hold');
create type payment_method   as enum ('upi','razorpay','card','netbanking','bank-transfer',
                                      'payment-link','cash-at-pickup','approved-credit');
create type payment_status   as enum ('pending','paid','partial','refunded','failed');
create type quote_status     as enum ('pending','quoted','accepted','converted','expired','rejected');
create type review_status    as enum ('pending','approved','rejected');
create type noise_level      as enum ('silent','low','medium','high','very-high');

-- ------------------------------------------------------------- profiles ----
-- Supabase: id references auth.users(id). Standalone Postgres: keep as PK.
create table profiles (
  id            uuid primary key default gen_random_uuid(),
  email         text unique not null,
  name          text not null,
  phone         text not null,
  role          user_role not null default 'retail',
  created_at    timestamptz not null default now()
);

create table addresses (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references profiles(id) on delete cascade,
  label       text not null default 'Home',
  name        text not null,
  phone       text not null,
  line1       text not null,
  line2       text,
  district    text not null,
  state_code  text not null,
  state_name  text not null,
  pin         text not null check (pin ~ '^[1-9][0-9]{5}$'),
  gstin       text,
  is_default  boolean not null default false
);

-- ------------------------------------------------------------ catalogue ----
create table brands (
  slug        text primary key,
  name        text not null,
  origin      text,
  logo_url    text,
  is_active   boolean not null default true
);

create table categories (
  slug        text primary key,
  name        text not null,
  tagline     text,
  description text,
  image_url   text,
  featured    boolean not null default false,
  sort_order  int not null default 0
);

create table subcategories (
  slug          text not null,
  category_slug text not null references categories(slug) on delete cascade,
  name          text not null,
  primary key (category_slug, slug)
);

create table products (
  id                 uuid primary key default gen_random_uuid(),
  slug               text unique not null,
  sku                text unique not null,
  name               text not null,
  brand_slug         text references brands(slug),
  category_slug      text not null references categories(slug),
  subcategory_slug   text not null,
  short_description  text not null default '',
  description        text not null default '',
  mrp                numeric(12,2) not null check (mrp >= 0),
  retail_price       numeric(12,2) not null check (retail_price >= 0),
  wholesale_price    numeric(12,2) not null check (wholesale_price >= 0),
  gst_rate           numeric(5,2) not null default 18,
  hsn_code           text not null default '36041000',
  moq_retail         int not null default 1,
  moq_wholesale      int not null default 1,
  unit_label         text not null default 'piece',
  stock              int not null default 0 check (stock >= 0),
  low_stock_threshold int not null default 10,
  badges             text[] not null default '{}',
  wholesale_only     boolean not null default false,
  featured           boolean not null default false,
  -- effects
  colours            text[] not null default '{}',
  effect_type        text,
  shot_count         int,
  duration_seconds   int,
  height_metres      numeric(6,1),
  noise_level        noise_level not null default 'medium',
  viewing_distance_m int not null default 10,
  occasions          text[] not null default '{}',
  -- technical
  manufacturer       text,
  pack_quantity      int not null default 1,
  carton_quantity    int not null default 1,
  gross_weight_kg    numeric(8,2),
  net_weight_kg      numeric(8,2),
  dimensions_cm      text,
  storage_note       text,
  -- safety
  outdoor_only       boolean not null default true,
  min_age            int not null default 18,
  safety_instructions text[] not null default '{}',
  storage_precautions text[] not null default '{}',
  -- availability: empty array = all states
  available_states   text[] not null default '{}',
  collections        text[] not null default '{}',
  video_url          text,
  video_poster_url   text,
  sold_count         int not null default 0,
  rating             numeric(3,2) not null default 0,
  review_count       int not null default 0,
  is_active          boolean not null default true,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index products_category_idx on products (category_slug, subcategory_slug);
create index products_price_idx    on products (retail_price);
create index products_search_idx   on products using gin (to_tsvector('english', name || ' ' || short_description));

create table product_images (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid not null references products(id) on delete cascade,
  url         text not null,
  alt         text,
  sort_order  int not null default 0
);

create table product_pack_sizes (
  id           uuid primary key default gen_random_uuid(),
  product_id   uuid not null references products(id) on delete cascade,
  key          text not null check (key in ('unit','packet','box','carton')),
  label        text not null,
  units        int not null check (units > 0),
  discount_pct numeric(5,2) not null default 0,
  unique (product_id, key)
);

-- Scheduled discounts (admin-managed)
create table product_discounts (
  id           uuid primary key default gen_random_uuid(),
  product_id   uuid not null references products(id) on delete cascade,
  pct          numeric(5,2) not null check (pct between 0 and 90),
  applies_to   text not null default 'retail' check (applies_to in ('retail','wholesale','both')),
  starts_at    timestamptz not null,
  ends_at      timestamptz not null,
  check (ends_at > starts_at)
);

-- ------------------------------------------------------------ wholesale ----
create table wholesale_profiles (
  user_id              uuid primary key references profiles(id) on delete cascade,
  business_name        text not null,
  contact_person       text not null,
  mobile               text not null,
  whatsapp             text,
  email                text not null,
  gstin                text not null,
  address              text,
  state_code           text not null,
  district             text,
  pin                  text,
  customer_type        customer_type not null default 'wholesaler',
  expected_volume      text,
  business_category    text,
  document_url         text,          -- secure storage bucket reference
  preferred_transport  text,
  status               wholesale_status not null default 'pending',
  tier                 wholesale_tier not null default 'silver',
  tier_discount_pct    numeric(5,2) not null default 0,
  customer_discount_pct numeric(5,2) not null default 0,
  credit_enabled       boolean not null default false,   -- NEVER default true
  credit_limit         numeric(14,2) not null default 0,
  credit_used          numeric(14,2) not null default 0,
  credit_due_date      date,
  overdue              boolean not null default false,
  show_outstanding     boolean not null default false,
  account_manager      text,
  internal_notes       text,
  applied_at           timestamptz not null default now(),
  reviewed_at          timestamptz
);

-- Customer-specific price overrides (admin-managed)
create table customer_prices (
  user_id     uuid not null references profiles(id) on delete cascade,
  product_id  uuid not null references products(id) on delete cascade,
  unit_price  numeric(12,2) not null,
  valid_until date,
  primary key (user_id, product_id)
);

-- --------------------------------------------------------------- orders ----
create table orders (
  id                     uuid primary key default gen_random_uuid(),
  order_number           text unique not null,
  user_id                uuid references profiles(id),
  customer_name          text not null,
  customer_phone         text not null,
  customer_email         text,
  customer_type          customer_type not null default 'retail',
  order_type             order_type not null,
  status                 order_status not null default 'new',
  subtotal               numeric(14,2) not null,
  discount               numeric(14,2) not null default 0,
  coupon_code            text,
  taxable_value          numeric(14,2) not null,
  cgst                   numeric(14,2) not null default 0,
  sgst                   numeric(14,2) not null default 0,
  igst                   numeric(14,2) not null default 0,
  grand_total            numeric(14,2) not null,
  payment_method         payment_method not null,
  payment_status         payment_status not null default 'pending',
  razorpay_order_id      text,
  razorpay_payment_id    text,
  freight_note           text,
  freight_responsibility text not null default 'to-pay',
  transport_preference   text,
  address_snapshot       jsonb,        -- frozen copy at order time
  pickup_slot            text,
  notes                  text,
  placed_at              timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);

create index orders_user_idx   on orders (user_id, placed_at desc);
create index orders_status_idx on orders (status);

create table order_items (
  id             uuid primary key default gen_random_uuid(),
  order_id       uuid not null references orders(id) on delete cascade,
  product_id     uuid references products(id),
  sku            text not null,
  name           text not null,
  pack_key       text not null,
  pack_label     text not null,
  units_per_pack int not null,
  quantity       int not null check (quantity > 0),
  unit_price     numeric(12,2) not null,   -- server-verified at order time
  line_total     numeric(14,2) not null,
  gst_rate       numeric(5,2) not null,
  hsn_code       text not null
);

create table order_events (
  id        uuid primary key default gen_random_uuid(),
  order_id  uuid not null references orders(id) on delete cascade,
  status    order_status not null,
  note      text,
  actor     text,
  at        timestamptz not null default now()
);

-- ----------------------------------------------------------- quotations ----
create table quotations (
  id            uuid primary key default gen_random_uuid(),
  quote_number  text unique not null,
  user_id       uuid references profiles(id),
  business_name text not null,
  contact_name  text not null,
  phone         text not null,
  email         text,
  state_code    text not null,
  district      text,
  status        quote_status not null default 'pending',
  freight_note  text,
  valid_until   date,
  payment_terms text,
  message       text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table quotation_items (
  id                uuid primary key default gen_random_uuid(),
  quotation_id      uuid not null references quotations(id) on delete cascade,
  product_id        uuid references products(id),
  sku               text not null,
  name              text not null,
  pack_key          text not null,
  quantity          int not null,
  quoted_unit_price numeric(12,2)     -- filled by admin when quoting
);

-- ------------------------------------------------- reviews & enquiries -----
create table reviews (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid not null references products(id) on delete cascade,
  user_id     uuid references profiles(id),
  author_label text not null,
  rating      int not null check (rating between 1 and 5),
  title       text not null,
  body        text not null,
  media_urls  text[] not null default '{}',
  verified    boolean not null default false,
  status      review_status not null default 'pending',
  created_at  timestamptz not null default now()
);

create table enquiries (
  id         uuid primary key default gen_random_uuid(),
  kind       text not null check (kind in ('product','wholesale','price-list','callback','contact','newsletter')),
  name       text not null,
  phone      text,
  email      text,
  message    text not null,
  status     text not null default 'open' check (status in ('open','in-progress','closed')),
  created_at timestamptz not null default now()
);

create table wishlists (
  user_id    uuid not null references profiles(id) on delete cascade,
  product_id uuid not null references products(id) on delete cascade,
  added_at   timestamptz not null default now(),
  primary key (user_id, product_id)
);

-- -------------------------------------------------------- serviceability ---
create table serviceability_rules (
  state_code                 text primary key,
  state_name                 text not null,
  serviceable                boolean not null default false,
  retail_checkout_enabled    boolean not null default false,
  wholesale_checkout_enabled boolean not null default false,
  pickup_available           boolean not null default true,
  transport_available        boolean not null default false,
  quotation_only             boolean not null default true,
  min_order_retail           numeric(12,2) not null default 0,
  min_order_wholesale        numeric(12,2) not null default 0,
  dispatch_estimate          text,
  freight_note               text,
  notes                      text
);

-- Product-level restrictions per state (e.g. green-cracker-only periods)
create table product_restrictions (
  product_id uuid not null references products(id) on delete cascade,
  state_code text not null,
  restricted boolean not null default true,
  reason     text,
  primary key (product_id, state_code)
);

-- ---------------------------------------------------------------- content --
create table content_blocks (
  key        text primary key,          -- 'hero-banners','announcements','budgets',...
  data       jsonb not null,
  updated_by text,
  updated_at timestamptz not null default now()
);

create table coupons (
  code        text primary key,
  kind        text not null check (kind in ('percent','flat')),
  value       numeric(12,2) not null,
  min_order   numeric(12,2) not null default 0,
  starts_at   timestamptz,
  ends_at     timestamptz,
  active      boolean not null default true
);

-- ---------------------------------------------------------------- audit ----
create table audit_log (
  id     bigint generated always as identity primary key,
  actor  text not null,
  action text not null,
  entity text not null,
  detail text,
  at     timestamptz not null default now()
);

-- ------------------------------------------------------------ RLS sketch ---
-- alter table profiles           enable row level security;
-- alter table addresses          enable row level security;
-- alter table orders             enable row level security;
-- alter table order_items        enable row level security;
-- alter table wholesale_profiles enable row level security;
-- alter table reviews            enable row level security;
--
-- create policy "own profile"  on profiles  for select using (auth.uid() = id);
-- create policy "own orders"   on orders    for select using (auth.uid() = user_id);
-- create policy "own address"  on addresses for all    using (auth.uid() = user_id);
-- create policy "public products" on products for select using (is_active);
-- Admin access via service-role key or a role claim check:
--   using (exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin'))
