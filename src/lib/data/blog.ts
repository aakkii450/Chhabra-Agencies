import type { BlogPost } from "@/lib/types";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "diwali-fireworks-buying-guide",
    title: "The Complete Diwali Fireworks Buying Guide",
    excerpt:
      "How to plan a family celebration: how much to buy, which mix works for different group sizes, and when to book for the best availability.",
    content: [
      "Every October our counter at Gadarpur answers the same question a hundred times a day: 'kitna lena chahiye?' — how much should we buy? After three decades of Diwali seasons, here is the honest answer.",
      "Start with your group, not your budget. For 2–4 children, a kids pack with sparklers, colour matches and small chakkars covers 30–40 happy minutes. A family of 6–10 needs a balanced assortment: anars and fountains as centrepieces, chakkars and sparklers to keep hands busy, one or two multi-shot cakes as highlights, and a garland if your neighbourhood enjoys sound.",
      "The most common mistake is buying only 'highlight' pieces. A 120-shot cake is spectacular for ninety seconds — but an evening is two hours long. The rhythm that works: open with sparklers, alternate ground items with aerial pieces, and save the biggest cake for the finale.",
      "On timing: advance bookings give you the widest selection. Popular family combos genuinely sell out two to three weeks before Diwali, and wholesale cartons go earlier still. Booking early also spreads your spend across weeks instead of one festival-week bill.",
      "Finally, budget a little for safety: a bucket, sand, and an agarbatti bundle for lighting. It is the cheapest line on the list and the most important one.",
    ],
    image: "/img/blog/diwali-buying-guide.svg",
    author: "Chhabra Agencies",
    publishedAt: "2026-06-15",
    tags: ["diwali", "buying-guide", "family"],
    readMinutes: 5,
  },
  {
    slug: "how-wholesale-fireworks-supply-works",
    title: "How Wholesale Fireworks Supply Actually Works in India",
    excerpt:
      "From Sivakasi production lines to your shop counter: sourcing seasons, transport rules, licensing basics and why advance payment wins.",
    content: [
      "Fireworks retail looks seasonal from the outside, but supply is a year-round operation. Production in Sivakasi peaks between January and August; the cartons your customers buy at Diwali were manufactured months earlier and moved north through a licensed chain.",
      "Sourcing early matters because capacity is finite. Manufacturers allocate production to wholesalers who commit early — which is why our advance-booking buyers get the full range while late orders take what remains.",
      "Transport is the least understood link. Fireworks travel only with licensed transporters authorised for explosive-class cargo, on defined routes, with proper documentation. This is why dispatch timelines are quoted in working days and why freight is typically 'to-pay' — the transporter bills the receiving party.",
      "Licensing runs through the whole chain: manufacturer, wholesaler godown, transporter and retailer each hold their own approvals. As a buyer, sourcing from a licensed wholesaler protects you — the paperwork behind every carton is what keeps your own shop compliant.",
      "And a word on credit: the fireworks trade traditionally ran on season-end settlement, and every trader has stories of what that cost them. We operate advance-payment-first. It keeps prices sharper for everyone and keeps relationships about supply, not recovery.",
    ],
    image: "/img/blog/wholesale-supply.svg",
    author: "Chhabra Agencies",
    publishedAt: "2026-05-20",
    tags: ["wholesale", "sivakasi", "business"],
    readMinutes: 6,
  },
  {
    slug: "fireworks-safety-for-families",
    title: "Fireworks Safety for Families: A Practical Checklist",
    excerpt:
      "The eight rules we repeat at our counter every season — plus what to do (and never do) when a firework doesn't light.",
    content: [
      "Fireworks are joyful and hazardous at the same time, and the difference between the two is almost always handling, not luck. These are the rules we repeat at our own counter.",
      "One: an adult lights, a child watches. Sparklers are the only item for young hands, and even those under supervision — a sparkler tip burns hot enough to cause serious injury.",
      "Two: outdoors only, on flat open ground. Check overhead for wires and branches before lighting anything aerial.",
      "Three: respect viewing distances. Small fountains need a few metres; multi-shot cakes and shells need twenty-five to fifty. The distance printed on our product pages is a minimum, not a suggestion.",
      "Four: light at arm's length with an agarbatti or long lighter, never a matchstick held over the fuse — and step away immediately.",
      "Five: the misfire rule. If a piece doesn't ignite, do not approach it for fifteen minutes. Then soak it in water. Re-lighting a misfire is the single most common cause of serious injury we hear about.",
      "Six: keep water and sand within reach, every time, no exceptions.",
      "Seven: store fireworks sealed, cool, dry and locked — never in a kitchen, never near a heater or generator.",
      "Eight: follow your local authority's rules on timings and permitted products. They change year to year, and they exist for reasons.",
    ],
    image: "/img/blog/family-safety.svg",
    author: "Chhabra Agencies",
    publishedAt: "2026-04-10",
    tags: ["safety", "family", "diwali"],
    readMinutes: 4,
  },
  {
    slug: "planning-wedding-fireworks",
    title: "Planning Wedding Fireworks: From Baraat to Finale",
    excerpt:
      "How to sequence fireworks across a wedding — entries, photos, the baraat and the night-sky finale — with realistic quantities and budgets.",
    content: [
      "Wedding fireworks fail in one of two ways: everything fires in ten chaotic minutes, or the good pieces burn while guests are inside eating. The fix is sequencing — matching items to moments.",
      "The baraat wants sound and walking pace: garland ladis timed to the procession and handheld electric sparklers for the groom's welcome line. Keep aerial pieces out of the baraat; crowds and rockets don't mix.",
      "For photo moments, daytime colour smoke is the modern favourite — silent, vivid and photogenic. For the varmala or cake moment, synchronized stage fountains give the drama without the decibels.",
      "The finale is where aerial budget belongs: multi-shot cakes and fancy shells fired from a cordoned open area by designated adults, after confirming venue permission and local rules. A 100-shot cake plus a few premium shells reads as a full professional finale to guests.",
      "Book two to three weeks ahead for weddings — unlike Diwali, wedding dates can't move, and we hold confirmed packages against advance payment so your pieces are packed and labelled by function.",
    ],
    image: "/img/blog/wedding-planning.svg",
    author: "Chhabra Agencies",
    publishedAt: "2026-03-18",
    tags: ["wedding", "events", "planning"],
    readMinutes: 5,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
