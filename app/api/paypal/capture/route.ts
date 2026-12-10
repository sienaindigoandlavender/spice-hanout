import { NextResponse } from "next/server";
import { ORDERS_OPEN } from "@/lib/shop";
import { parseOrder, orderNumber, placeOrder } from "@/lib/order";
import { paypalConfigured, captureOrder } from "@/lib/paypal";

export const dynamic = "force-dynamic";

/** Takes the money for an approved PayPal payment, checks the amount against the basket, then places the order as paid. */
export async function POST(req: Request) {
  if (!ORDERS_OPEN || !paypalConfigured()) return NextResponse.json({ error: "Online payment opens very soon." }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const orderId = typeof b.orderId === "string" ? b.orderId : "";
  if (!orderId) return NextResponse.json({ error: "Missing payment reference." }, { status: 400 });
  const p = parseOrder(b);
  if (!p.ok) return NextResponse.json({ error: p.error }, { status: 400 });
  const { eur, fr, ...rest } = p.d;
  try {
    const c = await captureOrder(orderId);
    if (c.status !== "COMPLETED" || c.currency !== "EUR" || c.amount + 0.01 < eur) {
      console.error("[paypal capture] mismatch", orderId, c, eur);
      return NextResponse.json({ error: "The payment did not match the basket. Nothing was ordered; write to us and we will sort it out." }, { status: 409 });
    }
    const number = orderNumber();
    await placeOrder({ ...rest, number, status: "paid", payment: "paypal", paypal_order_id: orderId, paypal_capture_id: c.captureId, paid_amount: c.amount, paid_currency: c.currency }, fr);
    return NextResponse.json({ ok: true, number, total: rest.total });
  } catch (e) {
    console.error("[paypal capture]", e);
    return NextResponse.json({ error: "The payment could not be confirmed. Please write to us before trying again." }, { status: 502 });
  }
}
