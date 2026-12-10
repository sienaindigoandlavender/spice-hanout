import { NextResponse } from "next/server";
import { ORDERS_OPEN } from "@/lib/shop";
import { parseOrder } from "@/lib/order";
import { paypalConfigured, createOrder } from "@/lib/paypal";

export const dynamic = "force-dynamic";

/** Starts a PayPal payment for the basket, in euros at the house rate. Nothing is saved until the capture. */
export async function POST(req: Request) {
  if (!ORDERS_OPEN || !paypalConfigured()) return NextResponse.json({ error: "Online payment opens very soon." }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const p = parseOrder(b);
  if (!p.ok) return NextResponse.json({ error: p.error }, { status: 400 });
  try {
    const orderId = await createOrder({ amount: p.d.eur, currency: "EUR", description: `Spice Hanout · ${p.d.lines.length} item${p.d.lines.length > 1 ? "s" : ""} · ${p.d.total} DH`, customId: `sh|${p.d.total}DH` });
    return NextResponse.json({ orderId, eur: p.d.eur });
  } catch (e) {
    console.error("[paypal create]", e);
    return NextResponse.json({ error: "Payment could not start. Try again in a moment, or choose cash on delivery." }, { status: 502 });
  }
}
