// The order, shared by cash on delivery (/api/order) and PayPal (/api/paypal/*).
// Prices come from the catalogue here, never from the browser.
import { shelfItem, deliveryFor, DELIVERY_CITIES, eurFor } from "./shop";
import { dbConfigured, insertOrder, type Order, type OrderLine } from "./db";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const str = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
const HOUSE = process.env.CONTACT_TO || "hello@zfriti.com";

export type Draft = Omit<Order, "number"> & { eur: number; fr: boolean };

/** Reads and checks a basket form. Returns the order to place, or a message for the customer. */
export function parseOrder(b: Record<string, unknown>): { ok: true; d: Draft } | { ok: false; error: string } {
  const fr = b.locale === "fr";
  const name = str(b.name, 120);
  const phone = str(b.phone, 40);
  const email = str(b.email, 254).toLowerCase();
  const city = str(b.city, 60);
  const address = str(b.address, 500);
  const notes = str(b.notes, 1000);
  if (!name || phone.replace(/\D/g, "").length < 9 || !address)
    return { ok: false, error: fr ? "Il nous faut votre nom, un numéro que le livreur peut appeler et votre adresse." : "Please add your name, a phone number the courier can call, and your address." };
  if (!DELIVERY_CITIES.includes(city)) return { ok: false, error: fr ? "Nous livrons à Marrakech pour le moment." : "We deliver in Marrakech for now." };
  if (email && !EMAIL.test(email)) return { ok: false, error: fr ? "Cette adresse e-mail ne semble pas correcte." : "That email address does not look right." };

  const raw = Array.isArray(b.lines) ? (b.lines as { slug?: unknown; qty?: unknown }[]) : [];
  const lines: OrderLine[] = [];
  for (const l of raw.slice(0, 40)) {
    const p = typeof l.slug === "string" ? shelfItem(l.slug) : undefined;
    if (!p) continue;
    const qty = Math.max(1, Math.min(24, Math.floor(Number(l.qty) || 1)));
    lines.push({ slug: p.handle, name: fr ? p.fr.name : p.name, weight: p.weight, qty, price: p.price });
  }
  if (!lines.length) return { ok: false, error: fr ? "Votre panier est vide." : "Your basket is empty." };
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const delivery = deliveryFor(subtotal);
  const total = subtotal + delivery;
  return { ok: true, d: { locale: fr ? "fr" : "en", fr, name, phone, email: email || null, city, address, notes: notes || null, lines, subtotal, delivery, total, eur: eurFor(total) } };
}

export function orderNumber() {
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

/** Saves the order and sends the emails. True if it reached the database or the house inbox. */
export async function placeOrder(o: Order, fr: boolean): Promise<boolean> {
  const paid = o.payment === "paypal";
  let saved = false;
  if (dbConfigured()) {
    try { await insertOrder(o); saved = true; } catch (e) { console.error("[order] save failed", e); }
  }
  const row = (l: OrderLine) => `<tr><td>${l.qty} ×</td><td>${esc(l.name)} <span style="color:#555">${esc(l.weight)}</span></td><td align="right">${l.price * l.qty} DH</td></tr>`;
  const table = (f: boolean) => {
    const totalLine = paid
      ? `<b>${f ? "Payé en ligne" : "Paid online"}</b></td><td align="right"><b>${o.total} DH · €${o.paid_amount?.toFixed(2)}</b>`
      : `<b>${f ? "À payer à la livraison" : "To pay on delivery"}</b></td><td align="right"><b>${o.total} DH</b>`;
    return `<table cellpadding="4" style="border-collapse:collapse">${o.lines.map(row).join("")}<tr><td></td><td>${f ? "Livraison" : "Delivery"}</td><td align="right">${o.delivery ? `${o.delivery} DH` : f ? "Offerte" : "Free"}</td></tr><tr><td></td><td>${totalLine}</td></tr></table>`;
  };
  const pay = paid ? `<p><b>PAID by PayPal</b> · capture ${esc(o.paypal_capture_id || "")} · €${o.paid_amount?.toFixed(2)}. The courier collects nothing.</p>` : `<p><b>Cash on delivery</b>: the courier collects ${o.total} DH.</p>`;
  const houseHtml = `<h2>New order ${o.number}</h2><p><b>${esc(o.name)}</b><br>${esc(o.phone)}${o.email ? `<br>${esc(o.email)}` : ""}<br>${esc(o.address)}<br>${esc(o.city)}</p>${o.notes ? `<p><i>${esc(o.notes)}</i></p>` : ""}${pay}${table(false)}${saved ? "" : '<p style="color:#a33">Not saved in the database: keep this email.</p>'}`;
  const sentHouse = await send([HOUSE], `Spice Hanout ${o.number} · ${o.name} · ${o.total} DH${paid ? " · PAID" : " · cash"}`, houseHtml, o.email || undefined);

  if (o.email) {
    const first = esc(o.name.split(" ")[0]);
    const close = paid ? (fr ? "Votre paiement est bien reçu : il n'y a rien à régler au livreur." : "Your payment is in: there is nothing to pay the courier.") : fr ? "Vous réglez en espèces au livreur." : "You pay the courier in cash.";
    await send(
      [o.email],
      fr ? `Votre commande Spice Hanout ${o.number}` : `Your Spice Hanout order ${o.number}`,
      fr
        ? `<p>Bonjour ${first},</p><p>Merci. Votre commande <b>${o.number}</b> est bien enregistrée. Nous moulons, pesons et emballons à Marrakech, et le livreur vous appelle avant de venir.</p>${table(true)}<p>${close}</p><p>Belle journée,<br>Spice Hanout</p>`
        : `<p>Hello ${first},</p><p>Thank you. Your order <b>${o.number}</b> is in. We grind, weigh and pack in Marrakech, and the courier calls before coming.</p>${table(false)}<p>${close}</p><p>Have a beautiful day,<br>Spice Hanout</p>`,
    );
  }
  return saved || sentHouse;
}
