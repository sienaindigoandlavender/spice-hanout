"use client";
import { usePathname } from "next/navigation";
import { localeOf } from "@/lib/locale";
import { DELIVERY_FEE_DH, FREE_DELIVERY_OVER_DH } from "@/lib/shop";

// The reassurance row above the footer, as classic shops do it: delivery, payment, freshness, a person to ask.
export default function Promises() {
  const fr = localeOf(usePathname() || "/") === "fr";
  const items: [string, string][] = fr
    ? [["Livraison à Marrakech", `${DELIVERY_FEE_DH} DH, offerte dès ${FREE_DELIVERY_OVER_DH} DH`], ["Espèces ou carte", "À la livraison, ou en ligne avec PayPal"], ["Moulu à la commande", "En petites quantités, à Marrakech"], ["Une question ?", "Nous répondons, en anglais ou en français"]]
    : [["Delivery in Marrakech", `${DELIVERY_FEE_DH} DH, free over ${FREE_DELIVERY_OVER_DH} DH`], ["Cash or card", "On delivery, or online with PayPal"], ["Ground to order", "In small batches, in Marrakech"], ["A question?", "We answer, in English or French"]];
  return (
    <section className="border-t border-ink/90 bg-bone">
      <ul className="mx-auto grid max-w-[1400px] grid-cols-2 gap-y-10 px-4 py-12 text-center md:grid-cols-4 md:px-10">
        {items.map(([h, p]) => (
          <li key={h} className="px-3">
            <p className="font-display text-[20px] leading-tight">{h}</p>
            <p className="mt-2 text-[14px] leading-[1.5]">{p}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
