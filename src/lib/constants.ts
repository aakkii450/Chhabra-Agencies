/**
 * Business constants for Chhabra Agencies.
 *
 * ⚠️ PLACEHOLDER NOTICE: phone numbers, email addresses, map links, timings
 * and licence details below are placeholders. Replace them with verified
 * business information (or set the matching NEXT_PUBLIC_* environment
 * variables) before going live.
 */

export const BUSINESS = {
  name: "Chhabra Agencies",
  legalName: "Chhabra Agencies",
  tagline: "Wholesale & Retail Fireworks • Trusted Since 1990",
  establishedYear: 1990,
  hsnCode: "36041000",
  gstRate: 18,
  address: {
    line1: "Main Market, Gadarpur", // PLACEHOLDER — confirm exact address
    district: "Udham Singh Nagar",
    stateName: "Uttarakhand",
    stateCode: "UK",
    pin: "263152",
    country: "India",
  },
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE ?? "+91 00000 00000", // PLACEHOLDER
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "910000000000", // PLACEHOLDER (digits only, with country code)
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL ?? "sales@chhabraagencies.example", // PLACEHOLDER
  timings: "Mon–Sat: 9:30 AM – 7:30 PM • Sun: By appointment (Diwali season: open daily)",
  mapUrl: "https://maps.google.com/?q=Gadarpur,Uttarakhand", // PLACEHOLDER
  licenceNote:
    "Licensed fireworks storage & trading — licence details available at our office. [PLACEHOLDER: add verified licence numbers]",
} as const;

export const SITE = {
  name: "Chhabra Agencies",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.chhabraagencies.example",
  description:
    "Chhabra Agencies — wholesale and retail fireworks supplier in Gadarpur, Uttarakhand since 1990. Direct Sivakasi sourcing, GST invoicing, bulk supply for wholesalers, distributors and events.",
  locale: "en_IN",
} as const;

export const STORAGE_KEYS = {
  location: "ca_location_v1",
  cart: "ca_cart_v1",
  wishlist: "ca_wishlist_v1",
  enquiry: "ca_enquiry_v1",
  recentlyViewed: "ca_recent_v1",
  recentSearches: "ca_searches_v1",
  ageAck: "ca_age_ack_v1",
} as const;

export const INDIAN_STATES: { code: string; name: string }[] = [
  { code: "AN", name: "Andaman & Nicobar Islands" },
  { code: "AP", name: "Andhra Pradesh" },
  { code: "AR", name: "Arunachal Pradesh" },
  { code: "AS", name: "Assam" },
  { code: "BR", name: "Bihar" },
  { code: "CH", name: "Chandigarh" },
  { code: "CG", name: "Chhattisgarh" },
  { code: "DL", name: "Delhi (NCT)" },
  { code: "GA", name: "Goa" },
  { code: "GJ", name: "Gujarat" },
  { code: "HR", name: "Haryana" },
  { code: "HP", name: "Himachal Pradesh" },
  { code: "JK", name: "Jammu & Kashmir" },
  { code: "JH", name: "Jharkhand" },
  { code: "KA", name: "Karnataka" },
  { code: "KL", name: "Kerala" },
  { code: "LA", name: "Ladakh" },
  { code: "MP", name: "Madhya Pradesh" },
  { code: "MH", name: "Maharashtra" },
  { code: "MN", name: "Manipur" },
  { code: "ML", name: "Meghalaya" },
  { code: "MZ", name: "Mizoram" },
  { code: "NL", name: "Nagaland" },
  { code: "OD", name: "Odisha" },
  { code: "PY", name: "Puducherry" },
  { code: "PB", name: "Punjab" },
  { code: "RJ", name: "Rajasthan" },
  { code: "SK", name: "Sikkim" },
  { code: "TN", name: "Tamil Nadu" },
  { code: "TS", name: "Telangana" },
  { code: "TR", name: "Tripura" },
  { code: "UK", name: "Uttarakhand" },
  { code: "UP", name: "Uttar Pradesh" },
  { code: "WB", name: "West Bengal" },
];

export const CUSTOMER_TYPES: { value: string; label: string; hint: string }[] = [
  { value: "retail", label: "Retail Customer", hint: "Buying for family celebrations" },
  { value: "wholesaler", label: "Wholesaler", hint: "Reselling through your own shop" },
  { value: "distributor", label: "Distributor", hint: "Multi-town or regional distribution" },
  { value: "event", label: "Event Buyer", hint: "Weddings, corporate & organised events" },
];

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com/", key: "facebook" }, // PLACEHOLDER
  { label: "Instagram", href: "https://instagram.com/", key: "instagram" }, // PLACEHOLDER
  { label: "YouTube", href: "https://youtube.com/", key: "youtube" }, // PLACEHOLDER
] as const;
