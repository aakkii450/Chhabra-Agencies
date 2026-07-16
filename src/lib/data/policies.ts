/**
 * Policy documents. ⚠️ PLACEHOLDER LEGAL TEXT — drafted as sensible defaults
 * for an Indian fireworks trading business. Chhabra Agencies must have these
 * reviewed by a legal professional before launch.
 */

export interface PolicyDoc {
  slug: string;
  title: string;
  description: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
}

export const POLICIES: PolicyDoc[] = [
  {
    slug: "terms",
    title: "Terms & Conditions",
    description: "Terms governing the use of the Chhabra Agencies website and purchase of fireworks.",
    updated: "2026-07-01",
    sections: [
      {
        heading: "1. About these terms",
        body: [
          "These terms govern your use of this website and any purchase, booking or enquiry made through it with Chhabra Agencies, Gadarpur, Uttarakhand (\"we\", \"us\"). By using the site or placing an order you accept these terms.",
          "Fireworks are regulated goods. Nothing on this site is an offer to sell where sale, dispatch or use is not legally permitted.",
        ],
      },
      {
        heading: "2. Eligibility",
        body: [
          "You must be 18 years or older to purchase fireworks. By ordering you confirm your age and that purchase and use of fireworks is permitted in your area at the time of order.",
          "Wholesale accounts are approved at our discretion and require valid business documentation including GSTIN.",
        ],
      },
      {
        heading: "3. Products, prices and availability",
        body: [
          "Product specifications (shot counts, durations, effects) are approximate and may vary between manufacturing lots.",
          "Prices are in Indian Rupees and exclusive of GST unless stated. Retail and wholesale prices are controlled separately; wholesale prices apply only to approved accounts. We may correct pricing errors before dispatch, offering you a full refund if you do not accept a corrected price.",
          "All orders are subject to stock availability and serviceability rules configured for your location and buyer type.",
        ],
      },
      {
        heading: "4. Orders and payment",
        body: [
          "An order is confirmed only after we accept it and, where applicable, receive the agreed advance payment. Default payment mode for wholesale orders is advance payment.",
          "Credit terms exist only for accounts explicitly approved by our administrator, within assigned limits, and are withdrawn automatically on overdue payment.",
          "Prices, discounts and totals are computed on our servers; values displayed in your browser are estimates until confirmed.",
        ],
      },
      {
        heading: "5. Delivery, pickup and risk",
        body: [
          "Pickup orders are released only to the booking adult with a valid ID.",
          "Dispatch, where offered, is via approved transporters. Unless agreed otherwise, freight is payable by the customer (to-pay) and risk in the goods passes on handover to the transporter. Note transit damage on the transporter record and report it to us within 48 hours.",
        ],
      },
      {
        heading: "6. Safe and lawful use",
        body: [
          "You are responsible for lawful storage, transport and use of fireworks after purchase, including following local timings and rules. Read our Safety Guide and product instructions before use.",
          "We are not liable for injury or damage arising from misuse, unlawful use, or failure to follow instructions.",
        ],
      },
      {
        heading: "7. General",
        body: [
          "We may update these terms; the version on this page applies to new orders. Disputes are subject to the courts of Udham Singh Nagar, Uttarakhand. [PLACEHOLDER — legal review required before launch.]",
        ],
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    description: "How Chhabra Agencies collects, uses and protects your personal information.",
    updated: "2026-07-01",
    sections: [
      {
        heading: "1. What we collect",
        body: [
          "Account details (name, email, phone), order and delivery details (address, PIN, GSTIN where provided), wholesale application details (business information and documents), enquiry messages, and your location selection (stored on your device).",
          "We do not store card or banking credentials; online payments are processed by our payment partner (Razorpay, when enabled).",
        ],
      },
      {
        heading: "2. How we use it",
        body: [
          "To process orders, bookings and quotations; verify wholesale accounts; provide GST invoices; arrange transport; respond to enquiries; and send order-related messages on WhatsApp, SMS or email.",
          "Marketing messages (such as season updates) are sent only if you opt in, and every message includes a way to opt out.",
        ],
      },
      {
        heading: "3. Sharing",
        body: [
          "We share only what is necessary with: payment providers (to process payment), transporters (name, phone, delivery address for dispatch), and authorities where legally required. We do not sell personal data.",
        ],
      },
      {
        heading: "4. Storage and your rights",
        body: [
          "Data is stored on secured infrastructure with access limited to authorised staff. Retention follows tax and legal requirements (GST records are retained as mandated).",
          "You may request a copy, correction or deletion of your personal data (subject to legal retention) by contacting us. [PLACEHOLDER — align with DPDP Act compliance review before launch.]",
        ],
      },
    ],
  },
  {
    slug: "payment",
    title: "Payment Policy",
    description: "Accepted payment methods, advance payment rules and refunds at Chhabra Agencies.",
    updated: "2026-07-01",
    sections: [
      {
        heading: "1. Accepted methods",
        body: [
          "UPI, debit/credit cards and net banking (via Razorpay when enabled), direct bank transfer (NEFT/RTGS/IMPS), secure payment links, and cash at pickup. Buy-now-pay-later services are not offered.",
        ],
      },
      {
        heading: "2. Advance payment",
        body: [
          "Wholesale orders are confirmed against advance payment by default. Seasonal advance bookings require the advance stated at booking; booked stock is reserved only after the advance is received.",
          "Administrator-approved credit accounts may order within their assigned limit; credit ordering is blocked automatically when the limit is exceeded or any payment is overdue.",
        ],
      },
      {
        heading: "3. Verification and security",
        body: [
          "Online payment callbacks are verified server-side using cryptographic signatures before any order is marked paid. Order totals are computed on our servers — amounts shown in the browser are estimates until confirmed.",
          "For bank transfers, share the UTR number on WhatsApp for fastest confirmation.",
        ],
      },
      {
        heading: "4. Refunds",
        body: [
          "Refunds for eligible cancellations are made to the original payment method within 5–7 working days of approval. Cash-at-pickup orders cancelled before collection carry no charge. See the Cancellation Policy for eligibility.",
        ],
      },
    ],
  },
  {
    slug: "shipping",
    title: "Shipping & Pickup Policy",
    description: "How pickup from Gadarpur and wholesale transport dispatch work, including freight terms.",
    updated: "2026-07-01",
    sections: [
      {
        heading: "1. Serviceability first",
        body: [
          "Fireworks move only where legally permitted. Serviceability, pickup, transport and checkout availability are configured per state and buyer type — your options are shown after selecting your location. We do not promise delivery everywhere in India.",
        ],
      },
      {
        heading: "2. Pickup from Gadarpur",
        body: [
          "Retail and wholesale pickup is available from our licensed godown during business hours at a confirmed slot. Bring your order number and a valid ID matching the booking name; goods are released only to the booking adult.",
        ],
      },
      {
        heading: "3. Wholesale transport dispatch",
        body: [
          "Dispatch is via approved transporters authorised for explosive-class cargo, on their scheduled routes, typically within the working-day estimate shown for your state. LR (bilty) details are shared on WhatsApp after booking.",
          "Delivery is to the transporter's godown in your town unless agreed otherwise. Timelines are estimates and can shift with route schedules and seasonal load.",
        ],
      },
      {
        heading: "4. Freight responsibility",
        body: [
          "Unless agreed otherwise in writing, freight is payable by the customer: either to-pay (you pay the transporter on delivery) or customer-arranged transport. Any different arrangement appears on your order or quotation.",
        ],
      },
      {
        heading: "5. Damage in transit",
        body: [
          "Note visible damage on the transporter's delivery record, photograph cartons before opening, and report to us within 48 hours. Verified transit damage is settled via replacement or credit note.",
        ],
      },
    ],
  },
  {
    slug: "cancellation",
    title: "Cancellation Policy",
    description: "When orders and advance bookings can be cancelled, and how refunds work.",
    updated: "2026-07-01",
    sections: [
      {
        heading: "1. Retail orders",
        body: [
          "Cancel free of charge any time before the order is Ready for Pickup (pickup orders) or Dispatched (transport orders). After that, cancellation is not possible — fireworks cannot be resold once released, so please collect on schedule.",
        ],
      },
      {
        heading: "2. Wholesale orders",
        body: [
          "Cancel before dispatch for a full refund of the advance, minus any transport booking charge already incurred. Orders already handed to the transporter cannot be cancelled.",
        ],
      },
      {
        heading: "3. Seasonal advance bookings",
        body: [
          "Diwali and event advance bookings hold stock against your name through the season. Cancellation terms (including any retention on very late cancellations) are stated at the time of booking. [PLACEHOLDER — confirm exact retention terms.]",
        ],
      },
      {
        heading: "4. Cancellations by us",
        body: [
          "We may cancel an order for stock shortfall, serviceability or legal restrictions, suspected fraud, or pricing errors — with a full refund of amounts paid for the cancelled portion.",
        ],
      },
      {
        heading: "5. Returns",
        body: [
          "Being hazardous goods, fireworks are not returnable once released, except for verified transit damage or a wrong-item error on our part.",
        ],
      },
    ],
  },
  {
    slug: "disclaimer",
    title: "Legal & Safety Disclaimer",
    description: "Important legal and safety notices for the Chhabra Agencies website.",
    updated: "2026-07-01",
    sections: [
      {
        heading: "Regulated products",
        body: [
          "Fireworks are explosive-class regulated products. Their sale, storage, transport and use are governed by law, licence conditions and seasonal directions of courts and local authorities, which vary by state, city and time. Availability shown on this site is always subject to these rules.",
        ],
      },
      {
        heading: "No universal delivery promise",
        body: [
          "We dispatch only to locations and buyer types marked serviceable by our administrator, through authorised transporters. If your area is not serviceable, we offer pickup from Gadarpur (where lawful for you) or no sale at all.",
        ],
      },
      {
        heading: "Use at your own responsibility",
        body: [
          "Fireworks are inherently hazardous. Follow the Safety Guide and each product's instructions. Adults must supervise all use; misuse can cause serious injury and property damage for which the user is responsible.",
        ],
      },
      {
        heading: "Demo content notice",
        body: [
          "This preview site contains clearly-labelled placeholder products, prices, images, reviews and business details for demonstration. They do not represent actual stock or offers until replaced with verified data by Chhabra Agencies. Licence details are shown as placeholders until verified numbers are supplied — no licence, certification or government approval is claimed here.",
        ],
      },
    ],
  },
];

export function getPolicy(slug: string): PolicyDoc | undefined {
  return POLICIES.find((p) => p.slug === slug);
}
