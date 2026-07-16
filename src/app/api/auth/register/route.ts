import { NextResponse } from "next/server";
import { hashPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { audit, findUserByEmail, getDb, newId } from "@/lib/server/store";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { isValidEmail, isValidPhone } from "@/lib/utils";
import type { User } from "@/lib/types";

export async function POST(req: Request) {
  const { allowed } = rateLimit(clientKey(req, "register"), { limit: 5, windowMs: 60_000 });
  if (!allowed) {
    return NextResponse.json({ error: "Too many attempts. Try again in a minute." }, { status: 429 });
  }

  let body: { name?: string; email?: string; phone?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!body.name?.trim() || !isValidEmail(body.email ?? "") || !isValidPhone(body.phone ?? "")) {
    return NextResponse.json({ error: "Valid name, email and Indian mobile number are required." }, { status: 400 });
  }
  if (!body.password || body.password.length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
  }
  if (findUserByEmail(body.email!)) {
    return NextResponse.json({ error: "An account already exists for this email — please log in." }, { status: 409 });
  }

  const user: User = {
    id: newId("u"),
    email: body.email!.trim().toLowerCase(),
    passwordHash: hashPassword(body.password),
    name: body.name.trim().slice(0, 80),
    phone: body.phone!.trim(),
    role: "retail",
    addresses: [],
    createdAt: new Date().toISOString(),
  };
  getDb().users.set(user.id, user);
  await createSession({ id: user.id, email: user.email, name: user.name, role: user.role });
  audit(user.email, "auth.register", user.id, "retail account created");

  return NextResponse.json({ ok: true });
}
