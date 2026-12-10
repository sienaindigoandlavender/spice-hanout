"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BasketCount } from "./Basket";
import { localeOf, twinOf, SHOW_FR } from "@/lib/locale";

export default function Header() {
  const path = usePathname() || "/";
  const fr = localeOf(path) === "fr";
  const home = fr ? "/fr" : "/";
  return (
    <header className="sticky top-0 z-40 bg-bone/95 border-b border-ink">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-4 md:px-10">
        <Link href={home} className="font-display text-[24px] leading-none">Spice Hanout</Link>
        <nav className="flex items-center gap-5 text-[15px] md:gap-8">
          <Link href={`${home}#shelf`} className="hover:underline underline-offset-4">{fr ? "Épices" : "Spices"}</Link>
          <Link href="/magazine" className="hidden hover:underline underline-offset-4 sm:inline">Magazine</Link>
          <Link href={fr ? "/fr/livraison" : "/shipping"} className="hidden hover:underline underline-offset-4 md:inline">{fr ? "Livraison" : "Delivery"}</Link>
          <Link href={fr ? "/fr/panier" : "/basket"} className="hover:underline underline-offset-4"><BasketCount fr={fr} /></Link>
          {/* EN/FR switch hidden until the French version is done (Jacqueline, 10 Dec 2026: "english first, when it's done we do the french version") */}
          {SHOW_FR && <Link href={twinOf(path)} hrefLang={fr ? "en" : "fr"} className="font-mono text-[13px] uppercase hover:underline underline-offset-4">{fr ? "EN" : "FR"}</Link>}
        </nav>
      </div>
    </header>
  );
}
