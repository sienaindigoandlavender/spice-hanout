"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BasketCount } from "./Basket";
import { localeOf, twinOf } from "@/lib/locale";

export default function Header() {
  const path = usePathname() || "/";
  const fr = localeOf(path) === "fr";
  const home = fr ? "/" : "/en";
  return (
    <header className="sticky top-0 z-40 bg-bone/95 border-b border-ink">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-4 md:px-10">
        <Link href={home} className="font-display text-[24px] leading-none">Spice Hanout</Link>
        <nav className="flex items-center gap-5 text-[15px] md:gap-8">
          <Link href={`${home}#rayon-epices`} className="hover:underline underline-offset-4">{fr ? "Épices" : "Spices"}</Link>
          <Link href="/magazine" className="hidden hover:underline underline-offset-4 sm:inline">Magazine</Link>
          <Link href={fr ? "/livraison" : "/shipping"} className="hidden hover:underline underline-offset-4 md:inline">{fr ? "Livraison" : "Delivery"}</Link>
          <Link href={fr ? "/panier" : "/basket"} className="hover:underline underline-offset-4"><BasketCount fr={fr} /></Link>
          <Link href={twinOf(path)} hrefLang={fr ? "en" : "fr"} className="font-mono text-[13px] uppercase hover:underline underline-offset-4">{fr ? "EN" : "FR"}</Link>
        </nav>
      </div>
    </header>
  );
}
