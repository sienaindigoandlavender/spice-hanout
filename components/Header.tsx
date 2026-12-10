"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BasketCount } from "./Basket";
import { localeOf, twinOf, SHOW_FR } from "@/lib/locale";
import { DELIVERY_FEE_DH, FREE_DELIVERY_OVER_DH } from "@/lib/shop";

// The classic header (Jacqueline, 10 Dec 2026: "more classic... like Fauchon"): a utility bar, the wordmark centred,
// the menu in small spaced capitals under a hairline. EN/FR switch hidden until the French version is done.
export default function Header() {
  const path = usePathname() || "/";
  const fr = localeOf(path) === "fr";
  const home = fr ? "/fr" : "/";
  const nav: [string, string][] = fr
    ? [["Épices du monde", "/fr#shelf"], ["Le magazine", "/magazine"], ["Livraison", "/fr/livraison"], ["Contact", "/contact"]]
    : [["Spices of the world", "/#shelf"], ["The magazine", "/magazine"], ["Delivery", "/shipping"], ["Contact", "/contact"]];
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
      <nav className="border-y border-ink/90">
        <ul className="mx-auto flex max-w-[1400px] items-center justify-start gap-6 overflow-x-auto px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em] md:justify-center md:gap-12 md:text-[12px]">
          {nav.map(([label, href]) => <li key={href} className="shrink-0"><Link href={href} className="hover:text-clay">{label}</Link></li>)}
        </ul>
      </nav>
    </header>
  );
}
