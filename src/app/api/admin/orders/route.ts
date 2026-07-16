import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth/session";
import { getDb, updateOrderStatus } from "@/lib/server/store";
import type { OrderStatus } from "@/lib/types";

const STATUSES: OrderStatus[] = [
  "new", "payment-pending", "payment-received", "processing", "ready-for-pickup",
  "transport-booked", "dispatched", "delivered", "completed", "cancelled", "on-hold",
];

/** Admin: update order status (with audit logging). */
export async function PATCH(req: Request) {
  const admin = await requireRole("admin");
  if (!admin) return NextResponse.json({ error: "Admin access required." }, { status: 403 });

  let body: { orderId?: string; status?: OrderStatus; note?: string; paymentStatus?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!body.orderId || !body.status || !STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "Valid orderId and status are required." }, { status: 400 });
  }

  const order = updateOrderStatus(body.orderId, body.status, admin.email, body.note);
  if (!order) return NextResponse.json({ error: "Order not found." }, { status: 404 });

  if (body.paymentStatus === "paid") order.paymentStatus = "paid";
  if (body.status === "payment-received") order.paymentStatus = "paid";

  return NextResponse.json({ ok: true });
}

/** Admin: list all orders (JSON, for potential client tables). */
export async function GET() {
  const admin = await requireRole("admin");
  if (!admin) return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  const orders = [...getDb().orders.values()].sort((a, b) =>
    b.placedAt.localeCompare(a.placedAt),
  );
  return NextResponse.json({ orders });
}
