import { NextResponse } from "next/server";
import { verifyPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { audit, findUserByEmail } from "@/lib/server/store";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const { allowed } = rateLimit(clientKey(req, "login"), { limit: 8, windowMs: 60_000 });
  if (!allowed) {
    return NextResponse.json({ error: "Too many login attempts. Try again in a minute." }, { status: 429 });
  }

  let body: { email?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const user = body.email ? findUserByEmail(body.email) : undefined;
  if (!user || !body.password || !verifyPassword(body.password, user.passwordHash)) {
    // Uniform error to avoid account enumeration.
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  await createSession({ id: user.id, email: user.email, name: user.name, role: user.role });
  audit(user.email, "auth.login", user.id, user.role);
  return NextResponse.json({ ok: true, role: user.role, name: user.name });
}
