import type { NoiseLevel, PackSize, Product, ProductBadge } from "@/lib/types";

/**
 * ⚠️ DEMO CATALOGUE — every product, price, stock figure, rating and image
 * below is a clearly-labelled PLACEHOLDER (isPlaceholder: true). Replace with
 * the real Chhabra Agencies range via the admin panel / CSV import before
 * launch.
 */

interface ProductSeed {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brandSlug: string;
  categorySlug: string;
  subcategorySlug: string;
  shortDescription: string;
  description: string;
  mrp: number;
  retailPrice: number;
  wholesalePrice: number;
  moqRetail?: number;
  moqWholesale?: number;
  unitLabel?: string;
  packQuantity: number;
  cartonQuantity: number;
  stock: number;
  badges?: ProductBadge[];
  colours: string[];
  effectType: string;
  shotCount?: number;
  durationSeconds?: number;
  heightMetres?: number;
  noiseLevel?: NoiseLevel;
  viewingDistanceMetres?: number;
  occasions?: string[];
  grossWeightKg: number;
  dimensionsCm?: string;
  minAge?: number;
  wholesaleOnly?: boolean;
  featured?: boolean;
  rating?: number;
  reviewCount?: number;
  availability?: "all" | string[];
  collections?: string[];
  createdAt: string;
  soldCount?: number;
  hasVideo?: boolean;
  packetUnits?: number;
}

function packSizes(seed: ProductSeed): PackSize[] {
  const sizes: PackSize[] = [{ key: "unit", label: `1 ${seed.unitLabel ?? "piece"}`, units: 1 }];
  if (seed.packetUnits && seed.packetUnits > 1) {
    sizes.push({ key: "packet", label: `Packet of ${seed.packetUnits}`, units: seed.packetUnits });
  }
  if (seed.packQuantity > 1) {
    sizes.push({
      key: "box",
      label: `Box of ${seed.packQuantity}`,
      units: seed.packQuantity,
      discountPct: 2,
    });
  }
  sizes.push({
    key: "carton",
    label: `Carton of ${seed.cartonQuantity}`,
    units: seed.cartonQuantity,
    discountPct: 5,
  });
  return sizes;
}

function make(seed: ProductSeed): Product {
  const img = `/img/products/${seed.slug}.svg`;
  return {
    id: seed.id,
    slug: seed.slug,
    sku: seed.sku,
    name: seed.name,
    brandSlug: seed.brandSlug,
    categorySlug: seed.categorySlug,
    subcategorySlug: seed.subcategorySlug,
    shortDescription: seed.shortDescription,
    description: seed.description,
    mrp: seed.mrp,
    retailPrice: seed.retailPrice,
    wholesalePrice: seed.wholesalePrice,
    gstRate: 18,
    hsnCode: "36041000",
    moqRetail: seed.moqRetail ?? 1,
    moqWholesale: seed.moqWholesale ?? seed.cartonQuantity,
    unitLabel: seed.unitLabel ?? "piece",
    packSizes: packSizes(seed),
    stock: seed.stock,
    lowStockThreshold: Math.max(10, Math.round(seed.cartonQuantity / 2)),
    badges: [...(seed.badges ?? []), ...(seed.hasVideo ? (["demo-video"] as ProductBadge[]) : [])],
    images: [img, `/img/products/${seed.slug}-alt.svg`],
    hoverImage: `/img/products/${seed.slug}-alt.svg`,
    videoUrl: seed.hasVideo ? "" : undefined, // PLACEHOLDER — set Cloudinary URL via admin
    videoPoster: seed.hasVideo ? `/img/products/${seed.slug}.svg` : undefined,
    effects: {
      colours: seed.colours,
      effectType: seed.effectType,
      shotCount: seed.shotCount,
      durationSeconds: seed.durationSeconds,
      heightMetres: seed.heightMetres,
      noiseLevel: seed.noiseLevel ?? "high",
      viewingDistanceMetres: seed.viewingDistanceMetres ?? (seed.heightMetres ? 25 : 8),
      occasions: seed.occasions ?? ["diwali"],
    },
    technical: {
      manufacturer: "Sivakasi partner unit [PLACEHOLDER]",
      packQuantity: seed.packQuantity,
      cartonQuantity: seed.cartonQuantity,
      grossWeightKg: seed.grossWeightKg,
      netWeightKg: Math.round(seed.grossWeightKg * 0.8 * 100) / 100,
      dimensionsCm: seed.dimensionsCm,
      storage: "Store flat in a cool, dry, locked place away from heat, flames and children.",
    },
    safety: {
      outdoorOnly: true,
      minAge: seed.minAge ?? 18,
      adultSupervision: true,
      instructions: [
        "Use outdoors only, on flat open ground, away from buildings and dry vegetation.",
        "Light at arm's length with an agarbatti or long lighter, then retire immediately.",
        "Never re-approach or re-light a piece that has not ignited — wait 15 minutes, then soak in water.",
        "Keep a bucket of water and sand within reach at all times.",
      ],
      storagePrecautions: [
        "Keep sealed in original packaging until use.",
        "Do not store near stoves, heaters, generators or fuel.",
      ],
    },
    wholesaleOnly: seed.wholesaleOnly ?? false,
    featured: seed.featured ?? false,
    rating: seed.rating ?? 4.3,
    reviewCount: seed.reviewCount ?? 0,
    availability: seed.availability ?? "all",
    collections: seed.collections ?? [],
    createdAt: seed.createdAt,
    soldCount: seed.soldCount ?? 100,
    isPlaceholder: true,
  };
}

export const PRODUCTS: Product[] = [
  /* ---------------------------- Aerial ---------------------------- */
  make({
    id: "p-001", slug: "skyburst-120-shots", sku: "CA-AER-001",
    name: "SkyBurst 120 Shots", brandSlug: "sivakasi-star",
    categorySlug: "aerial-fireworks", subcategorySlug: "multi-shot-cakes",
    shortDescription: "120-shot celebration cake with alternating gold willows and colour peonies.",
    description:
      "Our biggest crowd-pleaser: a single fuse fires 120 sequenced shots — gold willows, crackling palms and red-green peonies — over roughly 90 seconds. One piece anchors an entire family show. Demo product for illustration.",
    mrp: 5200, retailPrice: 3400, wholesalePrice: 2350,
    packQuantity: 2, cartonQuantity: 8, stock: 96,
    badges: ["best-seller", "popular"], hasVideo: true,
    colours: ["Gold", "Red", "Green", "Silver", "Purple"],
    effectType: "Multi-shot barrage with willow and peony bursts",
    shotCount: 120, durationSeconds: 90, heightMetres: 35, viewingDistanceMetres: 40,
    occasions: ["diwali", "wedding", "new-year"],
    grossWeightKg: 6.2, dimensionsCm: "30 × 30 × 28",
    featured: true, rating: 4.8, reviewCount: 41,
    collections: ["diwali-best-sellers", "high-shot-count", "diwali-specials", "most-colourful"],
    createdAt: "2026-04-02", soldCount: 2600,
  }),
  make({
    id: "p-002", slug: "crackling-king-60", sku: "CA-AER-002",
    name: "Crackling King 60", brandSlug: "golden-flame",
    categorySlug: "aerial-fireworks", subcategorySlug: "multi-shot-cakes",
    shortDescription: "60-shot cake ending in a loud crackling silver finale.",
    description:
      "Sixty brocade and crackling shots with a rapid-fire silver finale. A dependable mid-size cake for terrace and courtyard shows. Demo product for illustration.",
    mrp: 2800, retailPrice: 1850, wholesalePrice: 1290,
    packQuantity: 4, cartonQuantity: 16, stock: 140,
    badges: ["popular"], hasVideo: true,
    colours: ["Silver", "Gold", "Red"],
    effectType: "Brocade shots with crackling finale",
    shotCount: 60, durationSeconds: 55, heightMetres: 30, viewingDistanceMetres: 35,
    occasions: ["diwali", "wedding"],
    grossWeightKg: 3.4, dimensionsCm: "24 × 24 × 26",
    rating: 4.6, reviewCount: 27,
    collections: ["diwali-best-sellers", "high-shot-count", "loudest"],
    createdAt: "2026-03-20", soldCount: 1900,
  }),
  make({
    id: "p-003", slug: "colour-rain-30", sku: "CA-AER-003",
    name: "Colour Rain 30", brandSlug: "utsav-pyro",
    categorySlug: "aerial-fireworks", subcategorySlug: "colour-shots",
    shortDescription: "30 slow-falling colour comets — blue, aqua and violet rain.",
    description:
      "Thirty comet shots in unusual blue, aqua and violet shades that hang in the air like falling rain. A colour-lover's pick. Demo product for illustration.",
    mrp: 1600, retailPrice: 1050, wholesalePrice: 720,
    packQuantity: 4, cartonQuantity: 24, stock: 210,
    badges: ["new"], colours: ["Blue", "Aqua", "Violet", "Pink", "Lemon"],
    effectType: "Slow-fall colour comets",
    shotCount: 30, durationSeconds: 40, heightMetres: 25, viewingDistanceMetres: 30,
    occasions: ["diwali", "birthday", "new-year"],
    grossWeightKg: 2.1, dimensionsCm: "18 × 18 × 24",
    rating: 4.5, reviewCount: 12,
    collections: ["most-colourful", "new-arrivals", "diwali-specials"],
    createdAt: "2026-06-25", soldCount: 340,
  }),
  make({
    id: "p-004", slug: "whistling-rocket-pack", sku: "CA-AER-004",
    name: "Whistling Rocket Pack (10)", brandSlug: "veer-crackers",
    categorySlug: "aerial-fireworks", subcategorySlug: "rockets",
    shortDescription: "Classic whistling rockets with red-star burst, pack of 10.",
    description:
      "The evergreen Diwali rocket: a sharp whistle on the way up, a red star burst on top. Sold as a pack of ten with bamboo launch sticks. Demo product for illustration.",
    mrp: 450, retailPrice: 300, wholesalePrice: 195,
    unitLabel: "pack of 10", packQuantity: 10, cartonQuantity: 60, stock: 480,
    badges: ["popular"], colours: ["Red", "Silver"],
    effectType: "Whistling ascent with star burst",
    heightMetres: 40, durationSeconds: 4, viewingDistanceMetres: 45,
    occasions: ["diwali"],
    grossWeightKg: 0.8, dimensionsCm: "45 × 12 × 6",
    rating: 4.4, reviewCount: 19,
    collections: ["diwali-best-sellers", "budget-friendly", "loudest"],
    createdAt: "2026-03-05", soldCount: 2100,
  }),
  make({
    id: "p-005", slug: "thunder-sky-shot", sku: "CA-AER-005",
    name: "Thunder Sky Shot", brandSlug: "veer-crackers",
    categorySlug: "aerial-fireworks", subcategorySlug: "sky-shots",
    shortDescription: "Single heavy sky shot with a deep thunder report.",
    description:
      "A single-shot tube that sends a heavy salute skyward with a deep, chest-thumping report. For open grounds and experienced users only. Demo product for illustration.",
    mrp: 380, retailPrice: 250, wholesalePrice: 165,
    packQuantity: 10, cartonQuantity: 100, stock: 620,
    colours: ["Silver"], effectType: "Single salute with thunder report",
    shotCount: 1, heightMetres: 45, durationSeconds: 3, viewingDistanceMetres: 50,
    noiseLevel: "very-high", occasions: ["diwali", "wedding"],
    grossWeightKg: 0.5, dimensionsCm: "8 × 8 × 30",
    rating: 4.2, reviewCount: 15,
    collections: ["loudest"],
    createdAt: "2026-03-05", soldCount: 1500,
  }),
  make({
    id: "p-006", slug: "emerald-peacock-shell", sku: "CA-AER-006",
    name: "Emerald Peacock Shell", brandSlug: "nightsky-works",
    categorySlug: "aerial-fireworks", subcategorySlug: "fancy-shells",
    shortDescription: "Premium fancy shell opening into a green-gold peacock plume.",
    description:
      "A premium display shell that blossoms into a wide green-and-gold plume with a soft crackle tail — our signature wedding and event piece. Demo product for illustration.",
    mrp: 1500, retailPrice: 980, wholesalePrice: 660,
    packQuantity: 6, cartonQuantity: 36, stock: 84,
    badges: ["premium"], hasVideo: true,
    colours: ["Emerald", "Gold"], effectType: "Peacock plume shell with crackle tail",
    shotCount: 1, heightMetres: 38, durationSeconds: 6, viewingDistanceMetres: 45,
    occasions: ["wedding", "diwali", "corporate"],
    grossWeightKg: 1.2, dimensionsCm: "12 × 12 × 32",
    featured: true, rating: 4.7, reviewCount: 22,
    collections: ["premium-range", "wedding-specials", "most-colourful"],
    createdAt: "2026-04-18", soldCount: 760,
  }),
  make({
    id: "p-007", slug: "silver-spiral-repeater", sku: "CA-AER-007",
    name: "Silver Spiral Repeater 45", brandSlug: "nightsky-works",
    categorySlug: "aerial-fireworks", subcategorySlug: "aerial-repeaters",
    shortDescription: "45 spiralling silver shots with timed pauses for drama.",
    description:
      "Forty-five silver spinners climb in a spiral pattern with theatrical pauses between volleys. A distinctive rhythm that stands out from standard cakes. Demo product for illustration.",
    mrp: 2200, retailPrice: 1450, wholesalePrice: 990,
    packQuantity: 4, cartonQuantity: 16, stock: 112,
    colours: ["Silver", "White"], effectType: "Spiral repeater volleys",
    shotCount: 45, durationSeconds: 65, heightMetres: 28, viewingDistanceMetres: 35,
    occasions: ["diwali", "new-year"],
    grossWeightKg: 2.9, dimensionsCm: "22 × 22 × 25",
    rating: 4.5, reviewCount: 9,
    collections: ["high-shot-count", "premium-range"],
    createdAt: "2026-05-12", soldCount: 410,
  }),
  make({
    id: "p-008", slug: "lunar-halo-100", sku: "CA-AER-008",
    name: "Lunar Halo 100", brandSlug: "sivakasi-star",
    categorySlug: "aerial-fireworks", subcategorySlug: "aerial-repeaters",
    shortDescription: "100-shot premium repeater with ring-shaped silver halos.",
    description:
      "One hundred shots of ring-shaped silver halos and soft gold glitter — an elegant, less thunderous finale piece for premium shows. Demo product for illustration.",
    mrp: 4600, retailPrice: 3050, wholesalePrice: 2120,
    packQuantity: 2, cartonQuantity: 8, stock: 40,
    badges: ["new", "premium"], colours: ["Silver", "Gold", "White"],
    effectType: "Ring halo bursts with glitter",
    shotCount: 100, durationSeconds: 80, heightMetres: 32, viewingDistanceMetres: 40,
    noiseLevel: "medium", occasions: ["wedding", "diwali", "corporate"],
    grossWeightKg: 5.4, dimensionsCm: "28 × 28 × 27",
    featured: true, rating: 4.9, reviewCount: 7,
    collections: ["new-arrivals", "premium-range", "high-shot-count", "wedding-specials"],
    createdAt: "2026-07-01", soldCount: 120,
  }),

  /* ---------------------------- Ground ---------------------------- */
  make({
    id: "p-009", slug: "anar-gold-deluxe", sku: "CA-GRD-001",
    name: "Anar Gold Deluxe (Pack of 5)", brandSlug: "golden-flame",
    categorySlug: "ground-fireworks", subcategorySlug: "flower-pots",
    shortDescription: "Large golden flower pots throwing a 3-metre sparkling fountain.",
    description:
      "The classic big anar: each pot throws a dense golden fountain up to three metres with a gentle finishing crackle. Pack of five. Demo product for illustration.",
    mrp: 520, retailPrice: 340, wholesalePrice: 225,
    unitLabel: "pack of 5", packQuantity: 10, cartonQuantity: 40, stock: 900,
    badges: ["best-seller"], hasVideo: true,
    colours: ["Gold"], effectType: "Conical sparkling fountain",
    durationSeconds: 45, heightMetres: 3, viewingDistanceMetres: 8,
    noiseLevel: "low", occasions: ["diwali", "birthday", "religious"],
    grossWeightKg: 1.6, dimensionsCm: "20 × 20 × 14", minAge: 14,
    featured: true, rating: 4.7, reviewCount: 63,
    collections: ["diwali-best-sellers", "low-noise", "family-packs", "budget-friendly"],
    createdAt: "2026-03-01", soldCount: 4800,
  }),
  make({
    id: "p-010", slug: "anar-tricolour", sku: "CA-GRD-002",
    name: "Anar Tricolour (Pack of 5)", brandSlug: "utsav-pyro",
    categorySlug: "ground-fireworks", subcategorySlug: "flower-pots",
    shortDescription: "Flower pots that shift saffron → white → green as they burn.",
    description:
      "A festive twist on the anar: the fountain changes from saffron to white to green through its burn. A guaranteed crowd smile. Demo product for illustration.",
    mrp: 620, retailPrice: 410, wholesalePrice: 275,
    unitLabel: "pack of 5", packQuantity: 10, cartonQuantity: 40, stock: 640,
    badges: ["popular"], colours: ["Saffron", "White", "Green"],
    effectType: "Colour-changing fountain",
    durationSeconds: 40, heightMetres: 2.5, viewingDistanceMetres: 8,
    noiseLevel: "low", occasions: ["diwali", "religious", "birthday"],
    grossWeightKg: 1.6, dimensionsCm: "20 × 20 × 14", minAge: 14,
    rating: 4.6, reviewCount: 34,
    collections: ["most-colourful", "low-noise", "family-packs", "diwali-specials"],
    createdAt: "2026-03-15", soldCount: 2900,
  }),
  make({
    id: "p-011", slug: "chakkar-deluxe-big", sku: "CA-GRD-003",
    name: "Ground Chakkar Deluxe (Pack of 10)", brandSlug: "veer-crackers",
    categorySlug: "ground-fireworks", subcategorySlug: "ground-chakkars",
    shortDescription: "Big spinning chakkars with gold sparks and colour flashes.",
    description:
      "Large-format ground chakkars that spin fast and long, throwing gold sparks with red and green flashes. Pack of ten. Demo product for illustration.",
    mrp: 380, retailPrice: 250, wholesalePrice: 160,
    unitLabel: "pack of 10", packQuantity: 10, cartonQuantity: 50, stock: 1100,
    badges: ["best-seller"], colours: ["Gold", "Red", "Green"],
    effectType: "Fast ground spinner",
    durationSeconds: 25, viewingDistanceMetres: 6,
    noiseLevel: "low", occasions: ["diwali", "birthday"],
    grossWeightKg: 0.9, dimensionsCm: "16 × 16 × 6", minAge: 14,
    rating: 4.5, reviewCount: 48,
    collections: ["diwali-best-sellers", "budget-friendly", "low-noise", "family-packs"],
    createdAt: "2026-03-01", soldCount: 4100,
  }),
  make({
    id: "p-012", slug: "chakkar-whistling", sku: "CA-GRD-004",
    name: "Whistling Chakkar (Pack of 10)", brandSlug: "veer-crackers",
    categorySlug: "ground-fireworks", subcategorySlug: "ground-chakkars",
    shortDescription: "Spinners that whistle as they whirl — kids' favourite.",
    description:
      "These chakkars add a cheeky rising whistle to the classic spin. Sold in packs of ten. Demo product for illustration.",
    mrp: 300, retailPrice: 195, wholesalePrice: 128,
    unitLabel: "pack of 10", packQuantity: 10, cartonQuantity: 50, stock: 780,
    colours: ["Gold", "Silver"], effectType: "Whistling ground spinner",
    durationSeconds: 20, viewingDistanceMetres: 6,
    noiseLevel: "medium", occasions: ["diwali", "birthday"],
    grossWeightKg: 0.85, dimensionsCm: "16 × 16 × 6", minAge: 14,
    rating: 4.3, reviewCount: 21,
    collections: ["budget-friendly", "family-packs"],
    createdAt: "2026-03-10", soldCount: 1700,
  }),
  make({
    id: "p-013", slug: "glitter-fountain-xl", sku: "CA-GRD-005",
    name: "Glitter Fountain XL", brandSlug: "nightsky-works",
    categorySlug: "ground-fireworks", subcategorySlug: "fountains",
    shortDescription: "90-second XL fountain with silver glitter and colour pearls.",
    description:
      "A big-format fountain that runs a full minute and a half: silver glitter core with rising red, green and blue pearls. Perfect centrepiece for a family show. Demo product for illustration.",
    mrp: 950, retailPrice: 620, wholesalePrice: 410,
    packQuantity: 6, cartonQuantity: 24, stock: 260,
    badges: ["premium"], hasVideo: true,
    colours: ["Silver", "Red", "Green", "Blue"],
    effectType: "Long-duration glitter fountain",
    durationSeconds: 90, heightMetres: 4, viewingDistanceMetres: 10,
    noiseLevel: "low", occasions: ["diwali", "wedding", "birthday"],
    grossWeightKg: 1.8, dimensionsCm: "14 × 14 × 22", minAge: 14,
    featured: true, rating: 4.8, reviewCount: 31,
    collections: ["premium-range", "low-noise", "most-colourful", "family-packs"],
    createdAt: "2026-04-05", soldCount: 1300,
  }),
  make({
    id: "p-014", slug: "colour-match-box", sku: "CA-GRD-006",
    name: "Colour Matches (Box of 10)", brandSlug: "roshni-fireworks",
    categorySlug: "ground-fireworks", subcategorySlug: "colour-matches",
    shortDescription: "Handheld colour matches burning red, green and violet.",
    description:
      "Strike-and-hold colour matches that burn in vivid red, green and violet — a gentle starter firework for younger family members under supervision. Demo product for illustration.",
    mrp: 120, retailPrice: 80, wholesalePrice: 52,
    unitLabel: "box of 10", packQuantity: 20, cartonQuantity: 100, stock: 2400,
    colours: ["Red", "Green", "Violet"], effectType: "Handheld colour flame",
    durationSeconds: 30, viewingDistanceMetres: 2,
    noiseLevel: "silent", occasions: ["diwali", "birthday", "religious"],
    grossWeightKg: 0.25, dimensionsCm: "12 × 7 × 3", minAge: 8,
    rating: 4.4, reviewCount: 26,
    collections: ["low-noise", "budget-friendly", "family-packs"],
    createdAt: "2026-03-01", soldCount: 5200,
  }),
  make({
    id: "p-015", slug: "pencil-magic-colours", sku: "CA-GRD-007",
    name: "Magic Colour Pencils (Pack of 10)", brandSlug: "roshni-fireworks",
    categorySlug: "ground-fireworks", subcategorySlug: "pencil-fireworks",
    shortDescription: "Slim handheld pencils with soft gold and colour sparks.",
    description:
      "Slim pencil fireworks that burn steadily with soft gold sparks and colour tips — easy to hold, light and low-noise. Demo product for illustration.",
    mrp: 150, retailPrice: 100, wholesalePrice: 65,
    unitLabel: "pack of 10", packQuantity: 20, cartonQuantity: 100, stock: 1800,
    colours: ["Gold", "Red", "Green"], effectType: "Handheld pencil sparks",
    durationSeconds: 35, viewingDistanceMetres: 2,
    noiseLevel: "silent", occasions: ["diwali", "birthday"],
    grossWeightKg: 0.3, dimensionsCm: "26 × 8 × 3", minAge: 8,
    rating: 4.3, reviewCount: 17,
    collections: ["low-noise", "budget-friendly", "family-packs"],
    createdAt: "2026-03-01", soldCount: 3600,
  }),
  make({
    id: "p-016", slug: "smoke-rainbow-set", sku: "CA-GRD-008",
    name: "Rainbow Smoke Set (6 Colours)", brandSlug: "utsav-pyro",
    categorySlug: "ground-fireworks", subcategorySlug: "smoke-items",
    shortDescription: "Daytime colour smoke pots — six colours, zero bang.",
    description:
      "Daytime fun: six smoke pots in red, orange, yellow, green, blue and violet. Completely silent — great for photos, cricket celebrations and haldi functions. Demo product for illustration.",
    mrp: 480, retailPrice: 320, wholesalePrice: 210,
    unitLabel: "set of 6", packQuantity: 12, cartonQuantity: 48, stock: 520,
    badges: ["low-noise", "new"], colours: ["Red", "Orange", "Yellow", "Green", "Blue", "Violet"],
    effectType: "Colour smoke plume",
    durationSeconds: 60, viewingDistanceMetres: 5,
    noiseLevel: "silent", occasions: ["wedding", "birthday", "corporate"],
    grossWeightKg: 0.9, dimensionsCm: "18 × 12 × 8", minAge: 12,
    rating: 4.6, reviewCount: 14,
    collections: ["low-noise", "most-colourful", "new-arrivals", "wedding-specials"],
    createdAt: "2026-06-10", soldCount: 480,
  }),

  /* ---------------------------- Sound ----------------------------- */
  make({
    id: "p-017", slug: "hydro-bomb-classic", sku: "CA-SND-001",
    name: "Hydro Bomb Classic (Pack of 10)", brandSlug: "veer-crackers",
    categorySlug: "sound-fireworks", subcategorySlug: "bombs",
    shortDescription: "The classic green hydro bomb with a solid single report.",
    description:
      "The traditional green-wrapped hydro bomb — one solid, satisfying report per piece. Pack of ten. For open areas; follow local rules on sound crackers. Demo product for illustration.",
    mrp: 300, retailPrice: 200, wholesalePrice: 130,
    unitLabel: "pack of 10", packQuantity: 20, cartonQuantity: 100, stock: 1500,
    badges: ["popular"], colours: [], effectType: "Single loud report",
    durationSeconds: 1, viewingDistanceMetres: 15,
    noiseLevel: "very-high", occasions: ["diwali"],
    grossWeightKg: 0.7, dimensionsCm: "15 × 10 × 5",
    rating: 4.4, reviewCount: 37,
    collections: ["loudest", "diwali-best-sellers", "budget-friendly"],
    createdAt: "2026-03-01", soldCount: 4400,
  }),
  make({
    id: "p-018", slug: "laxmi-cracker-pack", sku: "CA-SND-002",
    name: "Classic Crackers (Pack of 25)", brandSlug: "golden-flame",
    categorySlug: "sound-fireworks", subcategorySlug: "crackers",
    shortDescription: "Everyday celebration crackers with a crisp double report.",
    description:
      "Crisp double-report crackers in the familiar red wrapper — the sound of Diwali mornings. Pack of twenty-five. Demo product for illustration.",
    mrp: 260, retailPrice: 170, wholesalePrice: 110,
    unitLabel: "pack of 25", packQuantity: 20, cartonQuantity: 80, stock: 1900,
    colours: [], effectType: "Double report cracker",
    durationSeconds: 1, viewingDistanceMetres: 12,
    noiseLevel: "high", occasions: ["diwali", "religious"],
    grossWeightKg: 0.6, dimensionsCm: "14 × 9 × 5",
    rating: 4.3, reviewCount: 29,
    collections: ["loudest", "budget-friendly", "diwali-best-sellers"],
    createdAt: "2026-03-01", soldCount: 3900,
  }),
  make({
    id: "p-019", slug: "garland-1000-wala", sku: "CA-SND-003",
    name: "Garland Ladi 1000 Wala", brandSlug: "veer-crackers",
    categorySlug: "sound-fireworks", subcategorySlug: "garland-crackers",
    shortDescription: "1000-cracker garland for grand openings and baraat welcomes.",
    description:
      "A thousand-cracker garland that rolls out a continuous wall of sound — the traditional welcome for baraats, inaugurations and temple festivals. Demo product for illustration.",
    mrp: 1450, retailPrice: 950, wholesalePrice: 640,
    packQuantity: 5, cartonQuantity: 20, stock: 320,
    badges: ["best-seller"], colours: [], effectType: "Continuous garland report chain",
    durationSeconds: 45, viewingDistanceMetres: 20,
    noiseLevel: "very-high", occasions: ["wedding", "diwali", "religious"],
    grossWeightKg: 2.2, dimensionsCm: "30 × 22 × 10",
    featured: true, rating: 4.7, reviewCount: 44,
    collections: ["loudest", "wedding-specials", "diwali-best-sellers"],
    createdAt: "2026-03-01", soldCount: 2300,
  }),
  make({
    id: "p-020", slug: "bijli-red-100", sku: "CA-SND-004",
    name: "Red Bijli Crackers (100)", brandSlug: "roshni-fireworks",
    categorySlug: "sound-fireworks", subcategorySlug: "bijli-crackers",
    shortDescription: "Small quick bijli crackers — 100 pieces per bundle.",
    description:
      "The small, quick-snap bijli cracker in its classic red paper — a hundred to a bundle, quintessential Diwali pocket money purchase. Demo product for illustration.",
    mrp: 180, retailPrice: 120, wholesalePrice: 78,
    unitLabel: "bundle of 100", packQuantity: 30, cartonQuantity: 120, stock: 2600,
    colours: [], effectType: "Quick single snap",
    durationSeconds: 1, viewingDistanceMetres: 8,
    noiseLevel: "high", occasions: ["diwali"],
    grossWeightKg: 0.4, dimensionsCm: "12 × 8 × 6",
    rating: 4.2, reviewCount: 23,
    collections: ["budget-friendly", "loudest"],
    createdAt: "2026-03-01", soldCount: 5100,
  }),
  make({
    id: "p-021", slug: "sound-express-series", sku: "CA-SND-005",
    name: "Sound Express Series (Set of 5)", brandSlug: "veer-crackers",
    categorySlug: "sound-fireworks", subcategorySlug: "sound-series",
    shortDescription: "Five escalating sound pieces from snap to thunder.",
    description:
      "A curated ladder of five sound crackers, each louder than the last — from a polite snap to a proper thunderclap finale. Demo product for illustration.",
    mrp: 520, retailPrice: 350, wholesalePrice: 230,
    unitLabel: "set of 5", packQuantity: 12, cartonQuantity: 48, stock: 700,
    colours: [], effectType: "Escalating report series",
    durationSeconds: 10, viewingDistanceMetres: 15,
    noiseLevel: "very-high", occasions: ["diwali"],
    grossWeightKg: 0.9, dimensionsCm: "20 × 12 × 6",
    rating: 4.4, reviewCount: 11,
    collections: ["loudest"],
    createdAt: "2026-04-22", soldCount: 900,
  }),
  make({
    id: "p-022", slug: "atom-thunder-box", sku: "CA-SND-006",
    name: "Atom Thunder Box (Pack of 10)", brandSlug: "golden-flame",
    categorySlug: "sound-fireworks", subcategorySlug: "bombs",
    shortDescription: "Heavy-duty atom bombs with a deep echoing report.",
    description:
      "For those who measure Diwali in decibels: heavy-duty atom bombs with a deep, echoing report. Use only in open areas at full viewing distance. Demo product for illustration.",
    mrp: 420, retailPrice: 280, wholesalePrice: 185,
    unitLabel: "pack of 10", packQuantity: 15, cartonQuantity: 60, stock: 850,
    colours: [], effectType: "Heavy single report",
    durationSeconds: 1, viewingDistanceMetres: 20,
    noiseLevel: "very-high", occasions: ["diwali"],
    grossWeightKg: 0.9, dimensionsCm: "16 × 11 × 6",
    rating: 4.3, reviewCount: 18,
    collections: ["loudest"],
    createdAt: "2026-03-18", soldCount: 2000,
  }),

  /* --------------------------- Sparklers -------------------------- */
  make({
    id: "p-023", slug: "sparkler-gold-30cm", sku: "CA-SPK-001",
    name: "Gold Sparklers 30cm (Box of 10)", brandSlug: "roshni-fireworks",
    categorySlug: "sparklers", subcategorySlug: "gold-sparklers",
    shortDescription: "Classic 30cm gold phuljhari — warm, steady and generous.",
    description:
      "The definitive Diwali sparkler: 30 centimetres of warm golden sparks with a steady, generous burn. Box of ten. Demo product for illustration.",
    mrp: 110, retailPrice: 75, wholesalePrice: 48,
    unitLabel: "box of 10", packQuantity: 24, cartonQuantity: 144, stock: 4200,
    badges: ["best-seller"], colours: ["Gold"], effectType: "Handheld sparkler",
    durationSeconds: 50, viewingDistanceMetres: 2,
    noiseLevel: "silent", occasions: ["diwali", "birthday", "wedding", "religious"],
    grossWeightKg: 0.35, dimensionsCm: "32 × 6 × 3", minAge: 8,
    featured: true, rating: 4.8, reviewCount: 88,
    collections: ["diwali-best-sellers", "low-noise", "budget-friendly", "family-packs"],
    createdAt: "2026-03-01", soldCount: 9800,
  }),
  make({
    id: "p-024", slug: "sparkler-green-30cm", sku: "CA-SPK-002",
    name: "Green Sparklers 30cm (Box of 10)", brandSlug: "roshni-fireworks",
    categorySlug: "sparklers", subcategorySlug: "green-sparklers",
    shortDescription: "Vivid emerald-green 30cm sparklers, box of 10.",
    description:
      "A vivid emerald-green take on the classic phuljhari. 30cm sticks, box of ten. Demo product for illustration.",
    mrp: 120, retailPrice: 80, wholesalePrice: 52,
    unitLabel: "box of 10", packQuantity: 24, cartonQuantity: 144, stock: 3100,
    colours: ["Green"], effectType: "Handheld sparkler",
    durationSeconds: 50, viewingDistanceMetres: 2,
    noiseLevel: "silent", occasions: ["diwali", "birthday", "wedding"],
    grossWeightKg: 0.35, dimensionsCm: "32 × 6 × 3", minAge: 8,
    rating: 4.6, reviewCount: 41,
    collections: ["low-noise", "budget-friendly", "family-packs"],
    createdAt: "2026-03-01", soldCount: 6100,
  }),
  make({
    id: "p-025", slug: "sparkler-red-15cm", sku: "CA-SPK-003",
    name: "Red Sparklers 15cm (Box of 10)", brandSlug: "roshni-fireworks",
    categorySlug: "sparklers", subcategorySlug: "red-sparklers",
    shortDescription: "Short ruby-red sparklers sized for small hands.",
    description:
      "Shorter 15cm sparklers in ruby red — sized for smaller hands under adult supervision. Box of ten. Demo product for illustration.",
    mrp: 80, retailPrice: 55, wholesalePrice: 36,
    unitLabel: "box of 10", packQuantity: 24, cartonQuantity: 144, stock: 3600,
    colours: ["Red"], effectType: "Handheld sparkler",
    durationSeconds: 30, viewingDistanceMetres: 2,
    noiseLevel: "silent", occasions: ["diwali", "birthday"],
    grossWeightKg: 0.22, dimensionsCm: "17 × 6 × 3", minAge: 8,
    rating: 4.5, reviewCount: 33,
    collections: ["low-noise", "budget-friendly", "family-packs"],
    createdAt: "2026-03-01", soldCount: 5400,
  }),
  make({
    id: "p-026", slug: "sparkler-electric-50cm", sku: "CA-SPK-004",
    name: "Electric Sparklers 50cm (Box of 5)", brandSlug: "nightsky-works",
    categorySlug: "sparklers", subcategorySlug: "electric-sparklers",
    shortDescription: "Extra-long electric-white sparklers with intense shimmer.",
    description:
      "Half-metre 'electric' sparklers burning intense white with a fast shimmer — dramatic for wedding entries and cake moments. Box of five. Demo product for illustration.",
    mrp: 220, retailPrice: 150, wholesalePrice: 98,
    unitLabel: "box of 5", packQuantity: 20, cartonQuantity: 80, stock: 1400,
    badges: ["popular"], colours: ["White"], effectType: "Long handheld sparkler",
    durationSeconds: 90, viewingDistanceMetres: 2,
    noiseLevel: "silent", occasions: ["wedding", "birthday", "diwali"],
    grossWeightKg: 0.5, dimensionsCm: "52 × 7 × 3", minAge: 12,
    rating: 4.7, reviewCount: 27,
    collections: ["low-noise", "wedding-specials", "family-packs"],
    createdAt: "2026-04-01", soldCount: 2200,
  }),
  make({
    id: "p-027", slug: "sparkler-colour-mix", sku: "CA-SPK-005",
    name: "Colour Sparkler Mix (Box of 20)", brandSlug: "roshni-fireworks",
    categorySlug: "sparklers", subcategorySlug: "colour-sparklers",
    shortDescription: "Assorted box: gold, red, green and violet sparklers.",
    description:
      "One box, four colours: five each of gold, red, green and violet 30cm sparklers. The easy pick for family nights. Demo product for illustration.",
    mrp: 240, retailPrice: 160, wholesalePrice: 104,
    unitLabel: "box of 20", packQuantity: 12, cartonQuantity: 72, stock: 1900,
    badges: ["new"], colours: ["Gold", "Red", "Green", "Violet"],
    effectType: "Handheld sparkler assortment",
    durationSeconds: 50, viewingDistanceMetres: 2,
    noiseLevel: "silent", occasions: ["diwali", "birthday", "wedding"],
    grossWeightKg: 0.7, dimensionsCm: "32 × 12 × 4", minAge: 8,
    rating: 4.6, reviewCount: 12,
    collections: ["new-arrivals", "low-noise", "most-colourful", "family-packs"],
    createdAt: "2026-06-20", soldCount: 700,
  }),

  /* --------------------------- Gift packs ------------------------- */
  make({
    id: "p-028", slug: "kids-joy-pack", sku: "CA-GFT-001",
    name: "Kids Joy Pack", brandSlug: "utsav-pyro",
    categorySlug: "gift-packs", subcategorySlug: "kids-packs",
    shortDescription: "22-item low-noise starter pack for young celebrants.",
    description:
      "A gentle, supervised introduction to Diwali: 22 low-noise items — sparklers, colour matches, pencils, small chakkars and smoke pots. No loud bangs. Demo product for illustration.",
    mrp: 750, retailPrice: 499, wholesalePrice: 330,
    unitLabel: "pack", packQuantity: 6, cartonQuantity: 24, stock: 380,
    badges: ["low-noise", "popular"], colours: ["Gold", "Red", "Green"],
    effectType: "Assorted low-noise pack (22 items)",
    durationSeconds: 1800, viewingDistanceMetres: 5,
    noiseLevel: "low", occasions: ["diwali", "birthday"],
    grossWeightKg: 1.8, dimensionsCm: "35 × 25 × 12", minAge: 8,
    featured: true, rating: 4.8, reviewCount: 52,
    collections: ["family-packs", "low-noise", "diwali-specials", "budget-friendly"],
    createdAt: "2026-04-10", soldCount: 1600,
  }),
  make({
    id: "p-029", slug: "family-utsav-pack", sku: "CA-GFT-002",
    name: "Family Utsav Pack", brandSlug: "sivakasi-star",
    categorySlug: "gift-packs", subcategorySlug: "family-packs",
    shortDescription: "45-item balanced family assortment for a full evening.",
    description:
      "Our best-selling family box: 45 items balancing anars, chakkars, sparklers, small cakes, rockets and a garland — a complete evening for 6–10 people. Demo product for illustration.",
    mrp: 2400, retailPrice: 1599, wholesalePrice: 1080,
    unitLabel: "pack", packQuantity: 4, cartonQuantity: 12, stock: 290,
    badges: ["best-seller"], hasVideo: true,
    colours: ["Gold", "Red", "Green", "Silver"],
    effectType: "Assorted family pack (45 items)",
    durationSeconds: 5400, viewingDistanceMetres: 15,
    noiseLevel: "medium", occasions: ["diwali"],
    grossWeightKg: 5.5, dimensionsCm: "45 × 35 × 18",
    featured: true, rating: 4.9, reviewCount: 74,
    collections: ["diwali-best-sellers", "family-packs", "diwali-specials"],
    createdAt: "2026-04-10", soldCount: 2700,
  }),
  make({
    id: "p-030", slug: "premium-celebration-box", sku: "CA-GFT-003",
    name: "Premium Celebration Box", brandSlug: "nightsky-works",
    categorySlug: "gift-packs", subcategorySlug: "premium-gift-boxes",
    shortDescription: "Gift-grade box: premium cakes, shells and fountains for 60+ minutes.",
    description:
      "A gift-grade presentation box with our premium line: two 100-shot cakes, peacock shells, XL fountains and electric sparklers. Over an hour of display. Demo product for illustration.",
    mrp: 9500, retailPrice: 6499, wholesalePrice: 4550,
    unitLabel: "box", packQuantity: 2, cartonQuantity: 6, stock: 64,
    badges: ["premium"], colours: ["Gold", "Emerald", "Silver", "Blue"],
    effectType: "Premium assorted display box (28 items)",
    durationSeconds: 4200, viewingDistanceMetres: 35,
    noiseLevel: "medium", occasions: ["diwali", "wedding", "corporate"],
    grossWeightKg: 12, dimensionsCm: "60 × 40 × 25",
    featured: true, rating: 4.9, reviewCount: 19,
    collections: ["premium-range", "diwali-specials", "wedding-specials"],
    createdAt: "2026-05-01", soldCount: 350,
  }),
  make({
    id: "p-031", slug: "budget-dhamaka-box", sku: "CA-GFT-004",
    name: "Budget Dhamaka Box", brandSlug: "veer-crackers",
    categorySlug: "gift-packs", subcategorySlug: "budget-boxes",
    shortDescription: "Maximum celebration under ₹1000 — 30 assorted items.",
    description:
      "Everything a small family night needs under a thousand rupees: 30 assorted items across sparklers, chakkars, anars, bijli and two small cakes. Demo product for illustration.",
    mrp: 1500, retailPrice: 949, wholesalePrice: 640,
    unitLabel: "box", packQuantity: 6, cartonQuantity: 24, stock: 540,
    badges: ["popular"], colours: ["Gold", "Red", "Green"],
    effectType: "Assorted budget pack (30 items)",
    durationSeconds: 2700, viewingDistanceMetres: 12,
    noiseLevel: "medium", occasions: ["diwali"],
    grossWeightKg: 3.2, dimensionsCm: "40 × 30 × 15",
    rating: 4.5, reviewCount: 38,
    collections: ["budget-friendly", "family-packs", "diwali-best-sellers"],
    createdAt: "2026-04-15", soldCount: 2100,
  }),
  make({
    id: "p-032", slug: "corporate-gift-hamper", sku: "CA-GFT-005",
    name: "Corporate Gift Hamper", brandSlug: "nightsky-works",
    categorySlug: "gift-packs", subcategorySlug: "corporate-gift-packs",
    shortDescription: "Branded-sleeve corporate hamper with premium low-noise selection.",
    description:
      "A refined corporate Diwali gift: premium fountains, designer sparklers and colour smoke in an elegant sleeve that can carry your company branding (MOQ 25). GST invoice included. Demo product for illustration.",
    mrp: 2800, retailPrice: 1999, wholesalePrice: 1450,
    unitLabel: "hamper", moqRetail: 5, moqWholesale: 25,
    packQuantity: 5, cartonQuantity: 25, stock: 300,
    badges: ["premium", "low-noise"], colours: ["Gold", "Silver", "Blue"],
    effectType: "Curated low-noise gift assortment (18 items)",
    durationSeconds: 2400, viewingDistanceMetres: 10,
    noiseLevel: "low", occasions: ["corporate", "diwali"],
    grossWeightKg: 4, dimensionsCm: "48 × 32 × 16",
    rating: 4.7, reviewCount: 9,
    collections: ["premium-range", "low-noise"],
    createdAt: "2026-05-20", soldCount: 420,
  }),

  /* --------------------------- Wholesale -------------------------- */
  make({
    id: "p-033", slug: "wholesale-carton-sparklers", sku: "CA-WHL-001",
    name: "Sparkler Master Carton (144 Boxes)", brandSlug: "roshni-fireworks",
    categorySlug: "wholesale", subcategorySlug: "full-cartons",
    shortDescription: "Full master carton: 144 boxes of 30cm gold sparklers.",
    description:
      "Reseller staple: a factory-sealed master carton of 144 boxes of 30cm gold sparklers. Fast-moving, high-margin counter stock. Wholesale accounts only. Demo product for illustration.",
    mrp: 15840, retailPrice: 10800, wholesalePrice: 6480,
    unitLabel: "carton", moqRetail: 1, moqWholesale: 1,
    packQuantity: 144, cartonQuantity: 1, stock: 85,
    badges: ["wholesale-only", "best-seller"], colours: ["Gold"],
    effectType: "Master carton — 144 retail boxes",
    noiseLevel: "silent", occasions: ["diwali"],
    grossWeightKg: 22, dimensionsCm: "60 × 40 × 35",
    wholesaleOnly: true, rating: 4.8, reviewCount: 16,
    collections: ["diwali-best-sellers"],
    createdAt: "2026-03-01", soldCount: 640,
  }),
  make({
    id: "p-034", slug: "wholesale-carton-anar", sku: "CA-WHL-002",
    name: "Anar Master Carton (40 Packs)", brandSlug: "golden-flame",
    categorySlug: "wholesale", subcategorySlug: "full-cartons",
    shortDescription: "Master carton of 40 deluxe anar 5-packs.",
    description:
      "Forty retail-ready packs of our best-selling Anar Gold Deluxe in one sealed carton. Consistent quality from a single production lot. Wholesale accounts only. Demo product for illustration.",
    mrp: 20800, retailPrice: 13600, wholesalePrice: 8100,
    unitLabel: "carton", moqWholesale: 1,
    packQuantity: 40, cartonQuantity: 1, stock: 120,
    badges: ["wholesale-only"], colours: ["Gold"],
    effectType: "Master carton — 40 retail packs",
    noiseLevel: "low", occasions: ["diwali"],
    grossWeightKg: 28, dimensionsCm: "58 × 42 × 40",
    wholesaleOnly: true, rating: 4.7, reviewCount: 11,
    collections: ["diwali-best-sellers"],
    createdAt: "2026-03-01", soldCount: 510,
  }),
  make({
    id: "p-035", slug: "distributor-mega-pack", sku: "CA-WHL-003",
    name: "Distributor Mega Pack (Mixed 12 Cartons)", brandSlug: "sivakasi-star",
    categorySlug: "wholesale", subcategorySlug: "distributor-packs",
    shortDescription: "Curated 12-carton mixed assortment for new distributors.",
    description:
      "A ready-to-retail territory starter: twelve mixed cartons covering sparklers, anars, chakkars, sound crackers and family packs, curated from our fastest movers. Freight assistance available. Wholesale accounts only. Demo product for illustration.",
    mrp: 240000, retailPrice: 168000, wholesalePrice: 96000,
    unitLabel: "lot", moqWholesale: 1,
    packQuantity: 12, cartonQuantity: 1, stock: 14,
    badges: ["wholesale-only", "premium"], colours: ["Gold", "Red", "Green", "Silver"],
    effectType: "Mixed 12-carton distributor assortment",
    noiseLevel: "medium", occasions: ["diwali"],
    grossWeightKg: 300, dimensionsCm: "Pallet — 120 × 100 × 140",
    wholesaleOnly: true, rating: 4.9, reviewCount: 5,
    collections: [],
    createdAt: "2026-04-01", soldCount: 60,
  }),
  make({
    id: "p-036", slug: "clearance-mixed-lot", sku: "CA-WHL-004",
    name: "Clearance Mixed Lot (Previous Season)", brandSlug: "utsav-pyro",
    categorySlug: "wholesale", subcategorySlug: "clearance-stock",
    shortDescription: "Verified previous-season stock at clearance rates.",
    description:
      "Previous-season assorted stock, warehouse-checked and dry-stored, cleared at sharp rates for volume buyers. Quantities limited; sold as-is with inspection welcome at pickup. Wholesale accounts only. Demo product for illustration.",
    mrp: 60000, retailPrice: 42000, wholesalePrice: 24000,
    unitLabel: "lot", moqWholesale: 1,
    packQuantity: 6, cartonQuantity: 1, stock: 9,
    badges: ["wholesale-only", "clearance"], colours: ["Gold", "Red"],
    effectType: "Mixed 6-carton clearance assortment",
    noiseLevel: "medium", occasions: ["diwali"],
    grossWeightKg: 150, dimensionsCm: "6 cartons — various",
    wholesaleOnly: true, rating: 4.2, reviewCount: 6,
    collections: [],
    createdAt: "2026-05-15", soldCount: 45,
  }),

  /* ----------------------------- Events --------------------------- */
  make({
    id: "p-037", slug: "wedding-sky-package", sku: "CA-EVT-001",
    name: "Wedding Sky Package", brandSlug: "nightsky-works",
    categorySlug: "events", subcategorySlug: "wedding-fireworks",
    shortDescription: "Complete baraat-to-finale wedding fireworks set.",
    description:
      "A complete wedding arc: electric sparklers for the entry, colour smoke for photos, garland ladi for the baraat and a premium cake-and-shell finale. Our team helps you sequence it. Demo product for illustration.",
    mrp: 18000, retailPrice: 12500, wholesalePrice: 8900,
    unitLabel: "package", moqRetail: 1, moqWholesale: 2,
    packQuantity: 1, cartonQuantity: 4, stock: 36,
    badges: ["premium", "popular"], hasVideo: true,
    colours: ["Gold", "Emerald", "White", "Red"],
    effectType: "Curated wedding sequence (36 items)",
    durationSeconds: 5400, heightMetres: 38, viewingDistanceMetres: 45,
    noiseLevel: "high", occasions: ["wedding"],
    grossWeightKg: 26, dimensionsCm: "2 cartons — 60 × 40 × 35",
    featured: true, rating: 4.9, reviewCount: 13,
    collections: ["wedding-specials", "premium-range"],
    createdAt: "2026-04-25", soldCount: 210,
  }),
  make({
    id: "p-038", slug: "stage-silver-fountain-set", sku: "CA-EVT-002",
    name: "Stage Silver Fountain Set (4)", brandSlug: "nightsky-works",
    categorySlug: "events", subcategorySlug: "stage-items",
    shortDescription: "Four synchronized low-smoke silver stage fountains.",
    description:
      "Four matched low-smoke silver fountains for stage moments — cake cutting, ribbon cutting, award reveals. Low noise, minimal smoke, big visual. Outdoor/ventilated use only. Demo product for illustration.",
    mrp: 1900, retailPrice: 1290, wholesalePrice: 880,
    unitLabel: "set of 4", packQuantity: 6, cartonQuantity: 24, stock: 150,
    badges: ["low-noise", "new"], colours: ["Silver", "White"],
    effectType: "Synchronized stage fountains",
    durationSeconds: 30, heightMetres: 2.5, viewingDistanceMetres: 5,
    noiseLevel: "low", occasions: ["wedding", "corporate", "birthday"],
    grossWeightKg: 1.4, dimensionsCm: "24 × 18 × 12", minAge: 18,
    rating: 4.6, reviewCount: 8,
    collections: ["new-arrivals", "low-noise", "wedding-specials", "premium-range"],
    createdAt: "2026-06-28", soldCount: 190,
  }),
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
