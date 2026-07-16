import { CATEGORIES } from "@/lib/data/categories";
import { COLLECTIONS } from "@/lib/data/collections";

export interface NavColumn {
  title: string;
  href: string;
  image?: string;
  links: { label: string; href: string }[];
}

export interface NavItem {
  label: string;
  href: string;
  columns?: NavColumn[];
  highlight?: boolean;
}

const categoryColumns: NavColumn[] = CATEGORIES.map((cat) => ({
  title: cat.name,
  href: `/category/${cat.slug}`,
  image: cat.image,
  links: cat.subcategories.map((sub) => ({
    label: sub.name,
    href: `/category/${cat.slug}?sub=${sub.slug}`,
  })),
}));

export const MAIN_NAV: NavItem[] = [
  {
    label: "Shop",
    href: "/products",
    columns: categoryColumns.filter((c) =>
      ["Aerial Fireworks", "Ground Fireworks", "Sound Fireworks", "Sparklers"].includes(c.title),
    ),
  },
  {
    label: "Gift Packs",
    href: "/category/gift-packs",
    columns: categoryColumns.filter((c) => c.title === "Family & Gift Packs"),
  },
  {
    label: "Wholesale",
    href: "/wholesale",
    highlight: true,
    columns: [
      ...categoryColumns.filter((c) => c.title === "Wholesale"),
      {
        title: "Wholesale Services",
        href: "/wholesale",
        links: [
          { label: "Apply for Wholesale Account", href: "/wholesale/register" },
          { label: "Request Price List", href: "/wholesale#price-list" },
          { label: "Wholesale Dashboard", href: "/account/wholesale" },
          { label: "Bulk Quotation", href: "/quote" },
        ],
      },
    ],
  },
  {
    label: "Events",
    href: "/category/events",
    columns: [
      ...categoryColumns.filter((c) => c.title === "Events"),
      {
        title: "Plan With Us",
        href: "/contact",
        links: [
          { label: "Diwali Advance Booking", href: "/diwali-booking" },
          { label: "Wedding Fireworks", href: "/wedding-fireworks" },
          { label: "Corporate Orders", href: "/corporate-orders" },
        ],
      },
    ],
  },
  {
    label: "Collections",
    href: "/collections/best-sellers",
    columns: [
      {
        title: "Shop by Collection",
        href: "/products",
        links: COLLECTIONS.slice(0, 6).map((c) => ({
          label: c.name,
          href: `/collections/${c.slug}`,
        })),
      },
      {
        title: "More Collections",
        href: "/products",
        links: COLLECTIONS.slice(6).map((c) => ({
          label: c.name,
          href: `/collections/${c.slug}`,
        })),
      },
    ],
  },
  {
    label: "More",
    href: "/help",
    columns: [
      {
        title: "Company",
        href: "/about",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Store & Pickup Location", href: "/store-location" },
          { label: "Blogs", href: "/blog" },
          { label: "Contact", href: "/contact" },
        ],
      },
      {
        title: "Support",
        href: "/help",
        links: [
          { label: "Help Centre", href: "/help" },
          { label: "FAQ", href: "/faq" },
          { label: "Safety Guide", href: "/safety" },
          { label: "Track Order", href: "/track-order" },
          { label: "Wholesale Registration", href: "/wholesale/register" },
        ],
      },
    ],
  },
];

export const FOOTER_LINKS = {
  shop: [
    { label: "All Products", href: "/products" },
    { label: "Aerial Fireworks", href: "/category/aerial-fireworks" },
    { label: "Ground Fireworks", href: "/category/ground-fireworks" },
    { label: "Sparklers", href: "/category/sparklers" },
    { label: "Gift Packs", href: "/category/gift-packs" },
    { label: "New Arrivals", href: "/collections/new-arrivals" },
    { label: "Best Sellers", href: "/collections/best-sellers" },
  ],
  wholesale: [
    { label: "Wholesale Home", href: "/wholesale" },
    { label: "Apply for Account", href: "/wholesale/register" },
    { label: "Request Quotation", href: "/quote" },
    { label: "Wholesale Cartons", href: "/category/wholesale" },
    { label: "Diwali Advance Booking", href: "/diwali-booking" },
    { label: "Corporate Orders", href: "/corporate-orders" },
  ],
  help: [
    { label: "Help Centre", href: "/help" },
    { label: "FAQ", href: "/faq" },
    { label: "Track Order", href: "/track-order" },
    { label: "Safety Guide", href: "/safety" },
    { label: "Store & Pickup Location", href: "/store-location" },
    { label: "Contact Us", href: "/contact" },
  ],
  account: [
    { label: "My Account", href: "/account" },
    { label: "My Orders", href: "/account/orders" },
    { label: "Wishlist", href: "/account/wishlist" },
    { label: "Enquiry Basket", href: "/enquiry" },
    { label: "Wholesale Dashboard", href: "/account/wholesale" },
  ],
  policies: [
    { label: "Terms & Conditions", href: "/policies/terms" },
    { label: "Privacy Policy", href: "/policies/privacy" },
    { label: "Payment Policy", href: "/policies/payment" },
    { label: "Shipping & Pickup Policy", href: "/policies/shipping" },
    { label: "Cancellation Policy", href: "/policies/cancellation" },
    { label: "Legal & Safety Disclaimer", href: "/policies/disclaimer" },
  ],
};
