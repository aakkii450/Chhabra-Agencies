import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { audit, getDb, newId } from "@/lib/server/store";
import { INDIAN_STATES } from "@/lib/constants";
import { isValidGstin, isValidPhone, isValidPin } from "@/lib/utils";
import type { Address } from "@/lib/types";

export async function POST(req: Request) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Please sign in." }, { status: 401 });

  let body: Partial<Address>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!body.name?.trim() || !body.line1?.trim() || !body.district?.trim()) {
    return NextResponse.json({ error: "Name, address line and district are required." }, { status: 400 });
  }
  if (!isValidPhone(body.phone ?? "")) {
    return NextResponse.json({ error: "Valid phone number required." }, { status: 400 });
  }
  if (!isValidPin(body.pin ?? "")) {
    return NextResponse.json({ error: "Valid 6-digit PIN required." }, { status: 400 });
  }
  if (body.gstin && !isValidGstin(body.gstin)) {
    return NextResponse.json({ error: "GSTIN format invalid." }, { status: 400 });
  }

  const user = getDb().users.get(session.id);
  if (!user) return NextResponse.json({ error: "Account not found." }, { status: 404 });
  if (user.addresses.length >= 10) {
    return NextResponse.json({ error: "Address limit reached (10)." }, { status: 400 });
  }

  const stateCode = body.stateCode ?? "UK";
  const address: Address = {
    id: newId("addr"),
    label: (body.label ?? "Home").slice(0, 20),
    name: body.name.trim().slice(0, 80),
    phone: body.phone!.trim(),
    line1: body.line1.trim().slice(0, 160),
    line2: body.line2?.trim().slice(0, 160),
    district: body.district.trim().slice(0, 80),
    stateCode,
    stateName: INDIAN_STATES.find((s) => s.code === stateCode)?.name ?? stateCode,
    pin: body.pin!,
    gstin: body.gstin?.toUpperCase(),
    isDefault: user.addresses.length === 0,
  };
  user.addresses.push(address);
  audit(session.email, "account.address-add", session.id, address.label);

  return NextResponse.json({ ok: true, address });
}
