import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { audit, getDb, newId } from "@/lib/server/store";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { isValidEmail, isValidGstin, isValidPhone, isValidPin } from "@/lib/utils";
import type { CustomerType, WholesaleProfile } from "@/lib/types";

interface ApplyRequest {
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
}

/** Wholesale account application — always lands as "pending" for admin review. */
export async function POST(req: Request) {
  const { allowed } = rateLimit(clientKey(req, "wholesale-apply"), { limit: 4, windowMs: 60_000 });
  if (!allowed) {
    return NextResponse.json({ error: "Too many attempts. Please wait a minute." }, { status: 429 });
  }

  let body: ApplyRequest;
  try {
    body = (await req.json()) as ApplyRequest;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!body.businessName?.trim() || !body.contactPerson?.trim()) {
    return NextResponse.json({ error: "Business name and contact person are required." }, { status: 400 });
  }
  if (!isValidPhone(body.mobile ?? "")) {
    return NextResponse.json({ error: "Valid mobile number is required." }, { status: 400 });
  }
  if (!isValidEmail(body.email ?? "")) {
    return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
  }
  if (!isValidGstin(body.gstin ?? "")) {
    return NextResponse.json({ error: "A valid GSTIN is required for wholesale accounts." }, { status: 400 });
  }
  if (!isValidPin(body.pin ?? "")) {
    return NextResponse.json({ error: "Valid 6-digit PIN is required." }, { status: 400 });
  }

  const db = getDb();
  const user = await getSessionUser();
  const key = user?.id ?? newId("app");

  const existing = user ? db.wholesaleProfiles.get(user.id) : undefined;
  if (existing && existing.status !== "rejected") {
    return NextResponse.json(
      { error: `An application already exists for this account (status: ${existing.status}).` },
      { status: 409 },
    );
  }

  const profile: WholesaleProfile = {
    userId: key,
    businessName: body.businessName.trim().slice(0, 120),
    contactPerson: body.contactPerson.trim().slice(0, 80),
    mobile: body.mobile.trim(),
    whatsapp: (body.whatsapp || body.mobile).trim(),
    email: body.email.trim().toLowerCase(),
    gstin: body.gstin.toUpperCase(),
    address: body.address?.trim().slice(0, 240) ?? "",
    stateCode: body.stateCode ?? "UK",
    district: body.district?.trim().slice(0, 80) ?? "",
    pin: body.pin,
    customerType: body.customerType ?? "wholesaler",
    expectedVolume: body.expectedVolume?.slice(0, 80) ?? "",
    businessCategory: body.businessCategory?.slice(0, 120) ?? "",
    documentName: body.documentName?.slice(0, 120),
    preferredTransport: body.preferredTransport?.slice(0, 120) ?? "",
    status: "pending",
    tier: "silver",
    tierDiscountPct: 0,
    customerDiscountPct: 0,
    creditEnabled: false,
    creditLimit: 0,
    creditUsed: 0,
    overdue: false,
    showOutstanding: false,
    accountManager: "Wholesale Desk",
    appliedAt: new Date().toISOString(),
  };
  db.wholesaleProfiles.set(key, profile);
  audit(user?.email ?? body.email, "wholesale.apply", profile.businessName, `${profile.customerType} • ${profile.stateCode}`);

  return NextResponse.json({
    ok: true,
    status: "pending",
    linkedToAccount: Boolean(user),
  });
}
