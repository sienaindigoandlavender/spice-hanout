import { NextResponse } from "next/server";
import { ORDERS_OPEN } from "@/lib/shop";
import { parseOrder, orderNumber, placeOrder } from "@/lib/order";

export const dynamic = "force-dynamic";

/** Cash on delivery. */
export async function POST(req: Request) {
  if (!ORDERS_OPEN) return NextResponse.json({ error: "The shop opens very soon." }, { status: 403 });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Bad request" }, { status: 400 }); }
  if (String(b.website ?? "").trim()) return NextResponse.json({ ok: true, number: "SH" }); // honeypot
  const p = parseOrder(b);
  if (!p.ok) return NextResponse.json({ error: p.error }, { status: 400 });
  const { eur, fr, ...rest } = p.d;
  const number = orderNumber();
  const ok = await placeOrder({ ...rest, number, status: "new", payment: "cod" }, fr);
  if (!ok) return NextResponse.json({ error: fr ? "La commande n'est pas passée. Réessayez dans un instant." : "Your order did not go through. Please try again in a moment." }, { status: 502 });
  return NextResponse.json({ ok: true, number, total: rest.total });
}
