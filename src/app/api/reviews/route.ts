import { NextResponse } from "next/server";
import { getProductById } from "@/lib/data/products";
import { getSessionUser } from "@/lib/auth/session";
import { audit, getDb, newId } from "@/lib/server/store";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import type { Review } from "@/lib/types";

/** Review submission — always lands in "pending" for admin moderation. */
export async function POST(req: Request) {
  const { allowed } = rateLimit(clientKey(req, "reviews"), { limit: 5, windowMs: 60_000 });
  if (!allowed) {
    return NextResponse.json({ error: "Too many attempts. Please wait a minute." }, { status: 429 });
  }

  let body: { productId?: string; rating?: number; title?: string; body?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const product = body.productId ? getProductById(body.productId) : undefined;
  const rating = Math.round(Number(body.rating));
  if (!product || !Number.isFinite(rating) || rating < 1 || rating > 5 || !body.title?.trim() || !body.body?.trim()) {
    return NextResponse.json({ error: "Valid product, rating (1–5), title and review text are required." }, { status: 400 });
  }

  const user = await getSessionUser();
  const review: Review = {
    id: newId("r"),
    productId: product.id,
    authorLabel: user ? user.name : "Guest reviewer",
    rating,
    title: body.title.trim().slice(0, 80),
    body: body.body.trim().slice(0, 600),
    verified: Boolean(user),
    createdAt: new Date().toISOString(),
    status: "pending",
    isPlaceholder: true,
  };
  getDb().reviews.set(review.id, review);
  audit(user?.email ?? "guest", "review.submit", product.sku, `${rating}★ pending moderation`);

  return NextResponse.json({ ok: true, status: "pending" });
}
