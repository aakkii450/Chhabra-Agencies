import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth/session";
import { audit, getDb } from "@/lib/server/store";
import type { WholesaleTier } from "@/lib/types";

interface WholesalePatch {
  userId: string;
  action:
    | "approve"
    | "reject"
    | "block"
    | "set-tier"
    | "set-credit"
    | "clear-overdue"
    | "mark-overdue"
    | "note";
  tier?: WholesaleTier;
  tierDiscountPct?: number;
  customerDiscountPct?: number;
  creditEnabled?: boolean;
  creditLimit?: number;
  creditDueDate?: string;
  note?: string;
}

/** Admin: manage wholesale applicants and accounts. */
export async function PATCH(req: Request) {
  const admin = await requireRole("admin");
  if (!admin) return NextResponse.json({ error: "Admin access required." }, { status: 403 });

  let body: WholesalePatch;
  try {
    body = (await req.json()) as WholesalePatch;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const profile = getDb().wholesaleProfiles.get(body.userId);
  if (!profile) return NextResponse.json({ error: "Profile not found." }, { status: 404 });

  switch (body.action) {
    case "approve":
      profile.status = "approved";
      profile.reviewedAt = new Date().toISOString();
      break;
    case "reject":
      profile.status = "rejected";
      profile.reviewedAt = new Date().toISOString();
      break;
    case "block":
      profile.status = "blocked";
      break;
    case "set-tier":
      if (body.tier) profile.tier = body.tier;
      if (typeof body.tierDiscountPct === "number")
        profile.tierDiscountPct = Math.min(25, Math.max(0, body.tierDiscountPct));
      if (typeof body.customerDiscountPct === "number")
        profile.customerDiscountPct = Math.min(25, Math.max(0, body.customerDiscountPct));
      break;
    case "set-credit":
      profile.creditEnabled = Boolean(body.creditEnabled);
      if (typeof body.creditLimit === "number")
        profile.creditLimit = Math.max(0, body.creditLimit);
      if (body.creditDueDate) profile.creditDueDate = body.creditDueDate;
      break;
    case "mark-overdue":
      profile.overdue = true;
      break;
    case "clear-overdue":
      profile.overdue = false;
      break;
    case "note":
      profile.internalNotes = body.note?.slice(0, 500);
      break;
    default:
      return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  }

  audit(admin.email, `wholesale.${body.action}`, profile.businessName, body.note ?? "");
  return NextResponse.json({ ok: true, status: profile.status });
}
