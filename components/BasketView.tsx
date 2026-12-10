"use client";
import Link from "next/link";
import { useState } from "react";
import { useBasket } from "./Basket";
import { smallShot } from "./WorldCard";
import { SHELF_ITEMS, DELIVERY_CITIES, ORDERS_OPEN, deliveryFor, nameOf, productHref, type Locale } from "@/lib/shop";

const T = {
  fr: {
    title: "Panier", empty: "Votre panier est vide.", see: "Voir les épices", less: "Un de moins", more: "Un de plus",
    subtotal: "Sous-total", delivery: "Livraison", free: "Offerte", total: "À payer à la livraison",
    freeHint: (n: number) => `Plus que ${n} DH pour la livraison offerte.`,
    form: "Vos coordonnées", name: "Nom et prénom", phone: "Téléphone (le livreur vous appelle)", email: "E-mail (pour la confirmation, facultatif)",
    city: "Ville", address: "Adresse ou riad, quartier, repère", notes: "Un mot pour nous (facultatif)", notesPh: "Un message cadeau, un horaire qui vous arrange",
    cash: "Paiement en espèces au livreur. Livraison à Marrakech uniquement pour le moment.",
    send: "Passer la commande", busy: "Un instant",
    soon: "La boutique ouvre très bientôt. Gardez votre panier, il vous attend ici.",
    thanks: (n: string) => `Merci. Votre commande ${n} est enregistrée. Le livreur vous appelle avant de venir.`,
    again: "Retour à l'épicerie",
    err: "La commande n'est pas passée. Réessayez dans un instant.",
  },
  en: {
    title: "Basket", empty: "Your basket is empty.", see: "See the spices", less: "One less", more: "One more",
    subtotal: "Subtotal", delivery: "Delivery", free: "Free", total: "To pay on delivery",
    freeHint: (n: number) => `${n} DH more for free delivery.`,
    form: "Your details", name: "Full name", phone: "Phone (the courier calls you)", email: "Email (for the confirmation, optional)",
    city: "City", address: "Address or riad, neighbourhood, landmark", notes: "A note for us (optional)", notesPh: "A gift message, a time that suits you",
    cash: "Cash to the courier. Delivery in Marrakech only, for now.",
    send: "Place the order", busy: "One moment",
    soon: "The shop opens very soon. Keep your basket; it waits for you here.",
    thanks: (n: string) => `Thank you. Your order ${n} is in. The courier calls before coming.`,
    again: "Back to the grocery",
    err: "The order did not go through. Try again in a moment.",
  },
};

const field = "w-full border-0 border-b border-ink bg-transparent px-0 py-3 text-[18px] placeholder:text-ink placeholder:italic focus:outline-none";
const lab = "font-mono text-[12px] uppercase tracking-[0.16em]";

export default function BasketView({ l }: { l: Locale }) {
  const t = T[l];
  const { lines, set, clear } = useBasket();
  const [f, setF] = useState({ name: "", phone: "", email: "", city: DELIVERY_CITIES[0], address: "", notes: "", website: "" });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState("");
  const items = lines.map((x) => ({ ...x, b: SHELF_ITEMS.find((s) => s.handle === x.handle) })).filter((x) => x.b);
  const subtotal = items.reduce((s, x) => s + x.b!.price * x.qty, 0);
  const delivery = deliveryFor(subtotal);
  const home = l === "fr" ? "/" : "/en";

  async function order(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg("");
    const r = await fetch("/api/order", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...f, locale: l, lines: items.map((x) => ({ slug: x.handle, qty: x.qty })) }) });
    const j = await r.json().catch(() => ({}));
    if (j.ok) { clear(); setDone(j.number); }
    else { setMsg(j.error || t.err); setBusy(false); }
  }

  if (done) return (
    <section className="mx-auto max-w-[900px] px-4 py-16 md:px-10 md:py-24">
      <h1 className="font-display text-[52px] leading-none md:text-[72px]"><em>{l === "fr" ? "Merci" : "Thank you"}</em></h1>
      <p className="mt-8 text-[20px] leading-[1.6]">{t.thanks(done)}</p>
      <Link href={home} className="mt-10 inline-block bg-ink px-8 py-4 text-[16px] text-bone hover:bg-clay">{t.again}</Link>
    </section>
  );

  return (
    <section className="mx-auto max-w-[900px] px-4 py-16 md:px-10 md:py-24">
      <h1 className="font-display text-[52px] leading-none md:text-[72px]">{t.title}</h1>
      {items.length === 0 ? (
        <p className="mt-8 text-[18px]">{t.empty} <Link href={`${home}#rayon-epices`} className="underline underline-offset-4">{t.see}</Link>.</p>
      ) : (
        <>
          <ul className="mt-10 border-t border-ink">
            {items.map(({ b, qty }) => (
              <li key={b!.handle} className="grid grid-cols-[72px_1fr_auto] items-center gap-5 border-b border-ink py-5">
                <Link href={productHref(b!.handle, l)} className="block" style={{ background: b!.colour }}>
                  {b!.image && <img src={smallShot(b!.image, 200)} alt="" draggable={false} className="block h-auto w-full" />}
                </Link>
                <div>
                  <p className="font-display text-[24px] leading-tight">{nameOf(b!, l)}</p>
                  <p className="font-mono text-[13px]">{b!.weight} · {b!.price} DH</p>
                </div>
                <div className="flex items-center gap-3 text-[16px]">
                  <button onClick={() => set(b!.handle, qty - 1)} aria-label={t.less} className="px-2">−</button>
                  <span className="w-6 text-center">{qty}</span>
                  <button onClick={() => set(b!.handle, qty + 1)} aria-label={t.more} className="px-2">+</button>
                </div>
              </li>
            ))}
          </ul>

          <dl className="mt-8 grid grid-cols-[1fr_auto] gap-y-2 text-[17px]">
            <dt>{t.subtotal}</dt><dd className="text-end">{subtotal} DH</dd>
            <dt>{t.delivery}</dt><dd className="text-end">{delivery ? `${delivery} DH` : t.free}</dd>
            <dt className="border-t border-ink pt-3 font-display text-[24px]">{t.total}</dt><dd className="border-t border-ink pt-3 text-end font-display text-[24px]">{subtotal + delivery} DH</dd>
          </dl>
          {delivery > 0 && <p className="mt-3 text-[15px]">{t.freeHint(501 - subtotal)}</p>}

          {!ORDERS_OPEN ? (
            <p className="mt-12 border-t border-ink pt-6 text-[18px] leading-[1.6]">{t.soon}</p>
          ) : (
            <form onSubmit={order} className="mt-14 grid gap-7 border-t border-ink pt-8">
              <p className={lab}>{t.form}</p>
              <input type="text" name="website" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
              <label className="grid gap-1"><span className={lab}>{t.name}</span><input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" className={field} /></label>
              <label className="grid gap-1"><span className={lab}>{t.phone}</span><input required type="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} autoComplete="tel" className={field} /></label>
              <label className="grid gap-1"><span className={lab}>{t.email}</span><input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" className={field} /></label>
              <label className="grid gap-1"><span className={lab}>{t.city}</span>
                <select value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} className={field}>{DELIVERY_CITIES.map((c) => <option key={c}>{c}</option>)}</select>
              </label>
              <label className="grid gap-1"><span className={lab}>{t.address}</span><textarea required rows={2} value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} autoComplete="street-address" className={`${field} resize-y`} /></label>
              <label className="grid gap-1"><span className={lab}>{t.notes}</span><textarea rows={2} maxLength={1000} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} placeholder={t.notesPh} className={`${field} resize-y`} /></label>
              <p className="text-[15px]">{t.cash}</p>
              <div>
                <button type="submit" disabled={busy} className="bg-ink px-8 py-4 text-[16px] text-bone transition-colors hover:bg-clay disabled:bg-paper disabled:text-ink">{busy ? t.busy : `${t.send} · ${subtotal + delivery} DH`}</button>
                {msg && <p className="mt-4 text-[15px]">{msg}</p>}
              </div>
            </form>
          )}
        </>
      )}
    </section>
  );
}
