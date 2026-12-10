"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY } from "@/lib/company";
import { localeOf } from "@/lib/locale";

const COLS = {
  fr: [
    { title: "L'épicerie", links: [["Épices du monde", "/#rayon-epices"], ["Panier", "/panier"]] },
    { title: "Lire", links: [["Le magazine", "/magazine"], ["À propos (en anglais)", "/about"]] },
    { title: "Aide", links: [["Livraison et paiement", "/livraison"], ["Retours", "/returns"], ["Questions", "/faq"], ["Professionnels", "/contact?topic=Wholesale"], ["Cadeaux et mariages", "/contact?topic=Gifts%20and%20weddings"], ["Contact", "/contact"]] },
    { title: "Mentions", links: [["Confidentialité", "/privacy"], ["Conditions de vente", "/terms"]] },
  ],
  en: [
    { title: "The grocery", links: [["Spices of the world", "/en#rayon-epices"], ["Basket", "/basket"]] },
    { title: "Read", links: [["The magazine", "/magazine"], ["About us", "/about"], ["How we write about spices", "/notes"]] },
    { title: "Help", links: [["Delivery and payment", "/shipping"], ["Returns", "/returns"], ["Questions", "/faq"], ["Wholesale", "/contact?topic=Wholesale"], ["Gifts and weddings", "/contact?topic=Gifts%20and%20weddings"], ["Contact", "/contact"]] },
    { title: "Small print", links: [["Privacy", "/privacy"], ["Terms of sale", "/terms"]] },
  ],
};

export default function Footer() {
  const fr = localeOf(usePathname() || "/") === "fr";
  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto max-w-[1400px] px-4 pt-20 pb-10 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-display text-[40px] leading-none">Spice Hanout</p>
            <p className="mt-4 max-w-xs text-[16px] leading-[1.6]">{fr ? "L'épicerie de Marrakech. Épices du monde, moulues ici, livrées chez vous." : "The Marrakech grocery. Spices of the world, ground here, delivered to you."}</p>
          </div>
          <nav className="grid grid-cols-2 gap-10 md:col-span-8 md:grid-cols-4">
            {COLS[fr ? "fr" : "en"].map((c) => (
              <div key={c.title}>
                <p className="font-mono text-[12px] uppercase tracking-[0.16em]">{c.title}</p>
                <ul className="mt-4 space-y-2 text-[15px]">
                  {c.links.map(([label, href]) => <li key={href}><Link href={href} className="hover:italic">{label}</Link></li>)}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-bone pt-6 text-[13px] md:flex-row md:items-baseline md:justify-between">
          <p>© {new Date().getFullYear()} {COMPANY.legalName || COMPANY.brand} · {COMPANY.city}</p>
          <p>{fr ? "Prix en dirhams, toutes taxes comprises." : "Prices in dirhams, all taxes included."}</p>
          <p>{fr ? "Des aliments, pas des médicaments. Rien sur ce site n'est un conseil médical." : "Food, not medicine. Nothing on this site is medical advice."}</p>
          <p><Link href="/about" className="hover:italic">{fr ? "Fondé par Jacqueline P. Ng" : "Founded by Jacqueline P. Ng"}</Link></p>
        </div>
      </div>
    </footer>
  );
}
