import Link from "next/link";
import { AISLES, SHELF_ITEMS, DELIVERY_FEE_DH, FREE_DELIVERY_OVER_DH, type Locale } from "@/lib/shop";
import { allEntries } from "@/lib/magazine";
import ShelfCard from "./ShelfCard";
import EntryCard from "./EntryCard";

// The home of the grocery (Jacqueline, 10 Dec 2026: "Grocery first"). The aisles lead; the shelf follows.
const T = {
  fr: {
    kicker: "L'épicerie · Marrakech",
    title: <>Les épices du monde, <em>moulues à Marrakech.</em></>,
    intro: "Le zaatar du petit-déjeuner, le garam masala du dimanche, les épices à steak de Montréal pour ceux qui en rêvent. Commandez, nous moulons et emballons, le livreur sonne à votre porte.",
    strip: [`Livraison à Marrakech · ${DELIVERY_FEE_DH} DH`, `Offerte dès ${FREE_DELIVERY_OVER_DH} DH`, "Paiement à la livraison"],
    aisles: "Les rayons",
    soon: "Bientôt",
    open: "Ouvert",
    shelf: "Épices du monde",
    shelfLine: "Douze mélanges, moulus en petites quantités. Les classiques que l'on cherche partout à Marrakech, enfin au même endroit.",
    how: "Comment ça marche",
    steps: [["Vous commandez", "Ici, en quelques clics. Pas de compte, pas de carte bancaire."], ["Nous préparons", "Moulu, pesé et emballé à la main à Marrakech."], ["On vous livre", "Le livreur vous appelle avant de venir. Vous payez en espèces à la porte."]],
    read: "Le magazine",
    readNote: "en anglais",
    all: "Tout lire",
  },
  en: {
    kicker: "The grocery · Marrakech",
    title: <>Spices of the world, <em>ground in Marrakech.</em></>,
    intro: "Za'atar for breakfast, garam masala for Sunday, Montréal steak spice for those who miss it. You order, we grind and pack, the courier rings your bell.",
    strip: [`Delivery in Marrakech · ${DELIVERY_FEE_DH} DH`, `Free over ${FREE_DELIVERY_OVER_DH} DH`, "Cash on delivery"],
    aisles: "The aisles",
    soon: "Soon",
    open: "Open",
    shelf: "Spices of the world",
    shelfLine: "Twelve blends, ground in small batches. The classics people hunt for all over Marrakech, finally in one place.",
    how: "How it works",
    steps: [["You order", "Here, in a few clicks. No account, no card."], ["We pack", "Ground, weighed and packed by hand in Marrakech."], ["We deliver", "The courier calls before coming. You pay cash at the door."]],
    read: "The magazine",
    readNote: "",
    all: "Read it all",
  },
};

export default function GroceryHome({ l }: { l: Locale }) {
  const t = T[l];
  const reads = allEntries().slice(0, 4);
  return (
    <>
      <section className="mx-auto max-w-[1400px] px-4 pt-16 pb-12 md:px-10 md:pt-24 lg:pt-20">
        <p className="font-mono text-[13px] uppercase tracking-[0.16em]">{t.kicker}</p>
        <h1 className="mt-6 max-w-5xl font-display text-[52px] leading-[0.95] md:text-[104px] lg:text-[80px]">{t.title}</h1>
        <p className="mt-8 max-w-2xl text-[18px] leading-[1.6]">{t.intro}</p>
      </section>

      {/* the colours of the shelf, in order */}
      <div className="flex h-4 w-full" aria-hidden>
        {SHELF_ITEMS.map((b) => <span key={b.handle} className="flex-1" style={{ background: b.colour }} />)}
      </div>
      <div className="border-b border-ink">
        <ul className="mx-auto flex max-w-[1400px] flex-wrap gap-x-10 gap-y-2 px-4 py-4 font-mono text-[13px] uppercase tracking-[0.12em] md:px-10">
          {t.strip.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>

      <section className="mx-auto max-w-[1400px] px-4 py-16 md:px-10 md:py-20 lg:py-16">
        <p className="font-mono text-[13px] uppercase tracking-[0.16em]">{t.aisles}</p>
        <ul className="mt-6 grid grid-cols-2 border-t border-l border-ink md:grid-cols-4">
          {AISLES.map((a) => {
            const inner = (
              <>
                <span className="font-display text-[26px] leading-tight md:text-[32px]">{a[l]}</span>
                <span className="mt-6 font-mono text-[12px] uppercase tracking-[0.14em]">{a.live ? t.open : t.soon}</span>
              </>
            );
            return (
              <li key={a.key} className="border-r border-b border-ink">
                {a.live ? (
                  <a href="#rayon-epices" className="flex h-full min-h-[150px] flex-col justify-between bg-ink p-5 text-bone transition-colors hover:bg-clay md:p-7">{inner}</a>
                ) : (
                  <div className="flex h-full min-h-[150px] flex-col justify-between p-5 md:p-7">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section id="rayon-epices" className="scroll-mt-16 bg-paper">
        <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-10 md:py-24 lg:py-[4.5rem]">
          <div className="grid gap-6 border-b border-ink pb-8 md:grid-cols-12 md:items-end">
            <h2 className="font-display text-[48px] leading-[0.95] md:col-span-6 md:text-[80px] lg:text-[60px]"><em>{t.shelf}</em></h2>
            <p className="text-[17px] leading-[1.6] md:col-span-5 md:col-start-8">{t.shelfLine}</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {SHELF_ITEMS.map((b) => <ShelfCard key={b.handle} b={b} l={l} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-16 md:px-10 md:py-24 lg:py-[4.5rem]">
        <p className="font-mono text-[13px] uppercase tracking-[0.16em]">{t.how}</p>
        <ol className="mt-8 grid gap-10 border-t border-ink pt-8 md:grid-cols-3">
          {t.steps.map(([h, p], i) => (
            <li key={h}>
              <p className="font-mono text-[13px]">0{i + 1}</p>
              <p className="mt-3 font-display text-[30px] leading-tight">{h}</p>
              <p className="mt-3 max-w-sm text-[16px] leading-[1.6]">{p}</p>
            </li>
          ))}
        </ol>
      </section>

      {reads.length > 0 && (
        <section className="border-t border-ink">
          <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-10 md:py-24 lg:py-[4.5rem]">
            <div className="flex items-baseline justify-between gap-6">
              <p className="font-mono text-[13px] uppercase tracking-[0.16em]">{t.read}{t.readNote && <span className="normal-case tracking-normal"> · {t.readNote}</span>}</p>
              <Link href="/magazine" className="text-[15px] underline underline-offset-4 hover:text-clay">{t.all}</Link>
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-4">
              {reads.map((e) => <EntryCard key={`${e.kind}/${e.slug}`} e={e} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
