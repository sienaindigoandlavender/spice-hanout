"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BasketCount } from "./Basket";
import { localeOf, twinOf, SHOW_FR } from "@/lib/locale";
import { AISLES, SHELF_ITEMS, nameOf, productHref, DELIVERY_FEE_DH, FREE_DELIVERY_OVER_DH } from "@/lib/shop";

// The classic header (Jacqueline, 10 Dec 2026: "more classic... like Fauchon"): a utility bar, the wordmark centred,
// the menu in small spaced capitals under a hairline. EN/FR switch hidden until the French version is done.
export default function Header() {
  const path = usePathname() || "/";
  const fr = localeOf(path) === "fr";
  const home = fr ? "/fr" : "/";
  const nav: [string, string][] = fr
    ? [["Épices du monde", "/fr#shelf"], ["Le magazine", "/magazine"], ["Livraison", "/fr/livraison"], ["Contact", "/contact"]]
    : [["Spices of the world", "/#shelf"], ["The magazine", "/magazine"], ["Delivery", "/shipping"], ["Contact", "/contact"]];
  // The mega menu (Jacqueline, 10 Dec 2026: "an expanded navigation bar"): every aisle at a glance.
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const l = fr ? "fr" : "en";
  const soon = fr ? "Bientôt" : "Soon";
  const col = (title: string, items: typeof AISLES) => (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em]">{title}</p>
      <ul className="mt-4 grid gap-2.5">
        {items.map((a) => (
          <li key={a.key} className="text-[16px]">
            {a.live ? <Link href={fr ? "/fr#shelf" : "/#shelf"} className="hover:underline underline-offset-4">{a[l]}</Link>
              : <span>{a[l]} <span className="ml-1 font-mono text-[10px] uppercase tracking-[0.14em]">{soon}</span></span>}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <header className="sticky top-0 z-40 bg-bone">
      <div className="bg-navy text-bone">
        <p className="mx-auto max-w-[1400px] px-4 py-2 text-center font-mono text-[11px] uppercase tracking-[0.18em] md:px-10">
          {fr
            ? `Livraison à Marrakech · offerte dès ${FREE_DELIVERY_OVER_DH} DH · espèces ou carte`
            : `Delivery in Marrakech · ${DELIVERY_FEE_DH} DH, free over ${FREE_DELIVERY_OVER_DH} DH · cash or card`}
        </p>
      </div>
      <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 pt-5 pb-3 md:px-10">
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] md:block">Marrakech</span>
        <Link href={home} className="col-start-2 text-center">
          <span className="block font-display text-navy text-[19px] uppercase leading-none tracking-[0.14em] sm:text-[26px] sm:tracking-[0.22em] md:text-[34px]">Spice Hanout</span>
          <span className="mt-1.5 block font-display text-[13px] italic md:text-[14px]">{fr ? "Épicerie fine" : "Fine grocery"}</span>
        </Link>
        <div className="flex items-center justify-end gap-5 text-[14px]">
          {SHOW_FR && <Link href={twinOf(path)} hrefLang={fr ? "en" : "fr"} className="font-mono text-[12px] uppercase hover:underline underline-offset-4">{fr ? "EN" : "FR"}</Link>}
          <Link href={fr ? "/fr/panier" : "/basket"} className="font-mono text-[10px] uppercase tracking-[0.12em] hover:underline underline-offset-4 sm:text-[12px] sm:tracking-[0.14em]"><BasketCount fr={fr} /></Link>
        </div>
      </div>
      <nav className="relative border-y border-ink/90" onMouseLeave={() => setOpen(false)}>
        <ul className="mx-auto flex max-w-[1400px] items-center justify-start gap-6 overflow-x-auto px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em] md:justify-center md:gap-12 md:text-[12px]">
          <li className="shrink-0">
            <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} onMouseEnter={() => setOpen(true)} className={`uppercase tracking-[0.2em] hover:text-clay ${open ? "underline underline-offset-4" : ""}`}>
              {fr ? "La boutique" : "The shop"} <span aria-hidden>{open ? "–" : "+"}</span>
            </button>
          </li>
          {nav.map(([label, href]) => <li key={href} className="shrink-0"><Link href={href} className="hover:text-clay">{label}</Link></li>)}
        </ul>
        {open && (
          <div className="absolute inset-x-0 top-full max-h-[75vh] overflow-y-auto border-b border-ink/90 bg-bone">
            <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-10 sm:grid-cols-2 md:grid-cols-3 md:px-10">
              {col(fr ? "L'épicerie" : "The grocery", AISLES.filter((a) => !a.world))}
              {col(fr ? "Les cuisines du monde" : "The world's kitchens", AISLES.filter((a) => a.world))}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em]">{fr ? "Sur l'étagère" : "On the shelf now"}</p>
                <ul className="mt-4 grid gap-2.5">
                  {SHELF_ITEMS.map((b) => <li key={b.handle} className="text-[16px]"><Link href={productHref(b.handle, l)} className="hover:underline underline-offset-4">{nameOf(b, l)}</Link></li>)}
                </ul>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
