import { NextResponse } from "next/server";
import { audit, getDb, newId } from "@/lib/server/store";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { isValidEmail } from "@/lib/utils";
import type { EnquiryTicket } from "@/lib/types";

const KINDS: EnquiryTicket["kind"][] = [
  "product", "wholesale", "price-list", "callback", "contact", "newsletter",
];

/** General enquiries: contact form, callbacks, price list, newsletter. */
export async function POST(req: Request) {
  const { allowed } = rateLimit(clientKey(req, "enquiries"), { limit: 10, windowMs: 60_000 });
  if (!allowed) {
    return NextResponse.json({ error: "Too many attempts. Please wait a minute." }, { status: 429 });
  }

  let body: Partial<EnquiryTicket>;
  try {
    body = (await req.json()) as Partial<EnquiryTicket>;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const kind = KINDS.includes(body.kind as EnquiryTicket["kind"])
    ? (body.kind as EnquiryTicket["kind"])
    : "contact";
  if (!body.name?.trim() || !body.message?.trim()) {
    return NextResponse.json({ error: "Name and message are required." }, { status: 400 });
  }
  if (body.email && !isValidEmail(body.email)) {
    return NextResponse.json({ error: "Email format is invalid." }, { status: 400 });
  }

  const ticket: EnquiryTicket = {
    id: newId("e"),
    kind,
    name: body.name.trim().slice(0, 120),
    phone: body.phone?.trim().slice(0, 20),
    email: body.email?.trim().slice(0, 120),
    message: body.message.trim().slice(0, 1000),
    status: "open",
    createdAt: new Date().toISOString(),
  };
  getDb().enquiries.set(ticket.id, ticket);
  audit("visitor", "enquiry.create", ticket.id, `${kind}: ${ticket.name}`);

  return NextResponse.json({ ok: true });
}
