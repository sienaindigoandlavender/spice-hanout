import Link from "next/link";
import { type Locale, type ShelfItem, SHELF_ITEMS, nameOf, lineOf, originOf, useOf, insideOf, perHundred, productHref, DELIVERY_FEE_DH, FREE_DELIVERY_OVER_DH } from "@/lib/shop";
import { entriesForBlend, KIND_ONE } from "@/lib/magazine";
import { AddButton } from "./Basket";
import ShelfCard from "./ShelfCard";

const T = {
  fr: { back: "Épices du monde", inside: "Dedans", use: "Comment l'utiliser", delivery: "Livraison", deliveryLine: `À Marrakech, ${DELIVERY_FEE_DH} DH, offerte dès ${FREE_DELIVERY_OVER_DH} DH. En espèces au livreur, ou par carte en ligne.`, more: "Sur la même étagère", read: "Dans le magazine (en anglais)" },
  en: { back: "Spices of the world", inside: "Inside", use: "How to use it", delivery: "Delivery", deliveryLine: `In Marrakech, ${DELIVERY_FEE_DH} DH, free over ${FREE_DELIVERY_OVER_DH} DH. Cash to the courier, or by card online.`, more: "On the same shelf", read: "In the magazine" },
};

export default function ProductView({ b, l }: { b: ShelfItem; l: Locale }) {
  const t = T[l];
  const name = nameOf(b, l);
  const per = perHundred(b.price, b.weight);
  const others = SHELF_ITEMS.filter((x) => x.handle !== b.handle).slice(0, 4);
  const reads = entriesForBlend(b.handle).slice(0, 3);
  const home = l === "fr" ? "/fr#shelf" : "/#shelf";

  return (
    <>
      <section className="mx-auto grid max-w-[1400px] gap-10 px-4 py-12 md:grid-cols-12 md:gap-14 md:px-10 md:py-20 lg:py-16">
        <div className="md:col-span-6"><div className="md:sticky md:top-24">
          {b.image && (
            <div style={{ background: b.colour }}>
              <img src={b.image} alt={name} draggable={false} className="block h-auto w-full" />
            </div>
          )}
        </div></div>
        <div className="md:col-span-5 md:col-start-8">
          <Link href={home} className="font-mono text-[13px] uppercase tracking-[0.14em] hover:underline underline-offset-4">{t.back} · {originOf(b, l)}</Link>
          <h1 className="mt-4 font-display text-[52px] leading-[0.95] md:text-[72px] lg:text-[56px]">{name}</h1>
          <p className="mt-6 text-[19px] leading-[1.6]">{lineOf(b, l)}</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <AddButton handle={b.handle} price={b.price} fr={l === "fr"} />
            <span className="font-mono text-[13px]">{b.weight}{per && <> · {per}</>}</span>
          </div>

          <h2 className="mt-14 border-t border-ink pt-5 font-mono text-[13px] uppercase tracking-[0.14em]">{t.inside}</h2>
          <p className="mt-4 text-[16px] leading-[1.6]">{insideOf(b, l).join(", ")}</p>

          {useOf(b, l) && (
            <>
              <h2 className="mt-10 border-t border-ink pt-5 font-mono text-[13px] uppercase tracking-[0.14em]">{t.use}</h2>
              <p className="mt-4 text-[16px] leading-[1.6]">{useOf(b, l)}</p>
            </>
          )}

          <h2 className="mt-10 border-t border-ink pt-5 font-mono text-[13px] uppercase tracking-[0.14em]">{t.delivery}</h2>
          <p className="mt-4 text-[16px] leading-[1.6]">{t.deliveryLine}</p>
        </div>
      </section>

      {reads.length > 0 && (
        <section className="border-t border-ink">
          <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-10 md:py-20">
            <p className="font-mono text-[13px] uppercase tracking-[0.14em]">{t.read}</p>
            <ul className="mt-6 border-t border-ink">
              {reads.map((e) => (
                <li key={e.slug} className="border-b border-ink">
                  <Link href={`/magazine/${e.kind}/${e.slug}`} className="group grid gap-1 py-5 md:grid-cols-12 md:items-baseline">
                    <span className="font-mono text-[13px] md:col-span-2">{KIND_ONE[e.kind]}</span>
                    <span className="font-display text-[28px] leading-tight group-hover:italic md:col-span-5">{e.title}</span>
                    <span className="text-[16px] md:col-span-5">{e.dek}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-paper">
        <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-10 md:py-20">
          <p className="font-mono text-[13px] uppercase tracking-[0.14em]">{t.more}</p>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((x) => <ShelfCard key={x.handle} b={x} l={l} />)}
          </div>
        </div>
      </section>
    </>
  );
}

export const productLd = (b: ShelfItem, l: Locale, site: string) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: nameOf(b, l),
  description: lineOf(b, l),
  image: b.image,
  brand: { "@type": "Brand", name: "Spice Hanout" },
  offers: { "@type": "Offer", price: b.price, priceCurrency: "MAD", availability: "https://schema.org/InStock", url: `${site}${productHref(b.handle, l)}` },
});
