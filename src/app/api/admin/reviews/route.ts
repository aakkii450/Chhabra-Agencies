import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth/session";
import { audit, getDb } from "@/lib/server/store";

/** Admin: moderate reviews. */
export async function PATCH(req: Request) {
  const admin = await requireRole("admin");
  if (!admin) return NextResponse.json({ error: "Admin access required." }, { status: 403 });

  let body: { reviewId?: string; status?: "approved" | "rejected" };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const review = body.reviewId ? getDb().reviews.get(body.reviewId) : undefined;
  if (!review || !body.status || !["approved", "rejected"].includes(body.status)) {
    return NextResponse.json({ error: "Valid reviewId and status required." }, { status: 400 });
  }

  review.status = body.status;
  audit(admin.email, "review.moderate", review.id, `${review.productId} → ${body.status}`);
  return NextResponse.json({ ok: true });
}
