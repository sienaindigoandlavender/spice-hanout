import { NextResponse } from "next/server";
import { shelfItem, deliveryFor, DELIVERY_CITIES, ORDERS_OPEN } from "@/lib/shop";
import { dbConfigured, insertOrder, type OrderLine } from "@/lib/db";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const str = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
// Orders land in this inbox (Vercel CONTACT_TO); until spicehanout.com has its own mail, the Zfriti inbox.
const HOUSE = process.env.CONTACT_TO || "hello@zfriti.com";

function orderNumber() {
  const d = new Date();
  const ymd = `${String(d.getUTCFullYear()).slice(2)}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  return `SH-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
}

async function send(to: string[], subject: string, html: string, replyTo?: string) {
  const k = process.env.RESEND_API_KEY;
  if (!k) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${k}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.CONTACT_FROM || "Spice Hanout <onboarding@resend.dev>", to, subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  if (!res.ok) console.error("[order] resend failed", res.status, await res.text());
  return res.ok;
}

/** Basket → an order on our own books. Prices come from the catalogue here, never from the browser. */
export async function POST(req: Request) {
  if (!ORDERS_OPEN) return NextResponse.json({ error: "La boutique ouvre très bientôt." }, { status: 403 });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Bad request" }, { status: 400 }); }
  if (str(b.website, 100)) return NextResponse.json({ ok: true, number: "SH" }); // honeypot

  const fr = b.locale !== "en";
  const name = str(b.name, 120);
  const phone = str(b.phone, 40);
  const email = str(b.email, 254).toLowerCase();
  const city = str(b.city, 60);
  const address = str(b.address, 500);
  const notes = str(b.notes, 1000);
  if (!name || phone.replace(/\D/g, "").length < 9 || !address)
    return NextResponse.json({ error: fr ? "Il nous faut votre nom, un numéro que le livreur peut appeler et votre adresse." : "Please add your name, a phone number the courier can call, and your address." }, { status: 400 });
  if (!DELIVERY_CITIES.includes(city)) return NextResponse.json({ error: fr ? "Nous livrons à Marrakech pour le moment." : "We deliver in Marrakech for now." }, { status: 400 });
  if (email && !EMAIL.test(email)) return NextResponse.json({ error: fr ? "Cette adresse e-mail ne semble pas correcte." : "That email address does not look right." }, { status: 400 });

  const raw = Array.isArray(b.lines) ? (b.lines as { slug?: unknown; qty?: unknown }[]) : [];
  const lines: OrderLine[] = [];
  for (const l of raw.slice(0, 40)) {
    const p = typeof l.slug === "string" ? shelfItem(l.slug) : undefined;
    if (!p) continue;
    const qty = Math.max(1, Math.min(24, Math.floor(Number(l.qty) || 1)));
    lines.push({ slug: p.handle, name: fr ? p.fr.name : p.name, weight: p.weight, qty, price: p.price });
  }
  if (!lines.length) return NextResponse.json({ error: fr ? "Votre panier est vide." : "Your basket is empty." }, { status: 400 });

  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const delivery = deliveryFor(subtotal);
  const total = subtotal + delivery;
  const number = orderNumber();
  const order = { number, locale: fr ? "fr" : "en", name, phone, email: email || null, city, address, notes: notes || null, lines, subtotal, delivery, total };

  let saved = false;
  if (dbConfigured()) {
    try { await insertOrder(order); saved = true; } catch (e) { console.error("[order] save failed", e); }
  }

  const row = (l: OrderLine) => `<tr><td>${l.qty} ×</td><td>${esc(l.name)} <span style="color:#555">${esc(l.weight)}</span></td><td align="right">${l.price * l.qty} DH</td></tr>`;
  const table = (f: boolean) => `<table cellpadding="4" style="border-collapse:collapse">${lines.map(row).join("")}<tr><td></td><td>${f ? "Livraison" : "Delivery"}</td><td align="right">${delivery ? `${delivery} DH` : f ? "Offerte" : "Free"}</td></tr><tr><td></td><td><b>${f ? "À payer à la livraison" : "To pay on delivery"}</b></td><td align="right"><b>${total} DH</b></td></tr></table>`;
  const houseHtml = `<h2>Nouvelle commande ${number}</h2><p><b>${esc(name)}</b><br>${esc(phone)}${email ? `<br>${esc(email)}` : ""}<br>${esc(address)}<br>${esc(city)}</p>${notes ? `<p><i>${esc(notes)}</i></p>` : ""}${table(true)}${saved ? "" : '<p style="color:#a33">Pas enregistrée dans la base : gardez cet e-mail.</p>'}`;
  const sentHouse = await send([HOUSE], `Spice Hanout ${number} · ${name} · ${total} DH`, houseHtml, email || undefined);

  if (!saved && !sentHouse)
    return NextResponse.json({ error: fr ? "La commande n'est pas passée. Réessayez dans un instant." : "Your order did not go through. Please try again in a moment." }, { status: 502 });

  if (email) {
    const first = esc(name.split(" ")[0]);
    await send(
      [email],
      fr ? `Votre commande Spice Hanout ${number}` : `Your Spice Hanout order ${number}`,
      fr
        ? `<p>Bonjour ${first},</p><p>Merci. Votre commande <b>${number}</b> est bien enregistrée. Nous moulons, pesons et emballons à Marrakech, et le livreur vous appelle avant de venir.</p>${table(true)}<p>Vous réglez en espèces au livreur.</p><p>Belle journée,<br>Spice Hanout</p>`
        : `<p>Hello ${first},</p><p>Thank you. Your order <b>${number}</b> is in. We grind, weigh and pack in Marrakech, and the courier calls before coming.</p>${table(false)}<p>You pay the courier in cash.</p><p>Have a beautiful day,<br>Spice Hanout</p>`,
    );
  }
  return NextResponse.json({ ok: true, number, total });
}
