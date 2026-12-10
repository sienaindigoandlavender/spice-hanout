import Link from "next/link";
import { AISLES, SHELF_ITEMS, type Locale } from "@/lib/shop";
import { allEntries } from "@/lib/magazine";
import ShelfCard from "./ShelfCard";
import EntryCard from "./EntryCard";
import { smallShot } from "./WorldCard";

// The home of the grocery, in the classic register (Jacqueline, 10 Dec 2026: "more classic... like Fauchon"):
// centred titles with one word in italics, a short intro line, generous white space, the shelf in a calm grid.
const T = {
  en: {
    kicker: "Fine grocery · Marrakech",
    title: <>The taste of home, <em>in Marrakech.</em></>,
    intro: "Spice blends from the kitchens of the world, ground in small batches in Marrakech. Za'atar for breakfast, garam masala for Sunday, Montréal steak spice for those who have been missing it.",
    shop: "Shop the spices",
    delivery: "Delivery and payment",
    aislesKicker: "The aisles",
    aislesTitle: <>A small grocery, <em>carefully chosen.</em></>,
    soon: "Coming soon",
    open: "Discover",
    shelfKicker: "Spices of the world",
    shelfTitle: <>Twelve blends, <em>ground to order.</em></>,
    shelfLine: "The classics people hunt for all over Marrakech, finally in one place.",
    read: "The magazine",
    readTitle: <>Stories <em>from the table.</em></>,
    all: "Read the magazine",
  },
  fr: {
    kicker: "Épicerie fine · Marrakech",
    title: <>Le goût de chez soi, <em>à Marrakech.</em></>,
    intro: "Des mélanges d'épices venus des cuisines du monde, moulus en petites quantités à Marrakech. Le zaatar du petit-déjeuner, le garam masala du dimanche, les épices à steak de Montréal pour ceux qui en rêvent.",
    shop: "Voir les épices",
    delivery: "Livraison et paiement",
    aislesKicker: "Les rayons",
    aislesTitle: <>Une petite épicerie, <em>choisie avec soin.</em></>,
    soon: "Bientôt",
    open: "Découvrir",
    shelfKicker: "Épices du monde",
    shelfTitle: <>Douze mélanges, <em>moulus à la commande.</em></>,
    shelfLine: "Les classiques que l'on cherche partout à Marrakech, enfin au même endroit.",
    read: "Le magazine",
    readTitle: <>Des histoires <em>de table.</em></>,
    all: "Lire le magazine",
  },
};

const Kicker = ({ children }: { children: React.ReactNode }) => <p className="font-mono text-[11px] uppercase tracking-[0.22em]">{children}</p>;
const Title = ({ children }: { children: React.ReactNode }) => <h2 className="mx-auto mt-4 max-w-3xl font-display text-[38px] leading-[1.05] md:text-[56px] lg:text-[44px]">{children}</h2>;

export default function GroceryHome({ l }: { l: Locale }) {
  const t = T[l];
  const reads = allEntries().slice(0, 4);
  const hero = SHELF_ITEMS.slice(0, 3);
  return (
    <>
      <section className="mx-auto max-w-[1400px] px-4 pt-16 pb-14 text-center md:px-10 md:pt-24 lg:pt-20">
        <Kicker>{t.kicker}</Kicker>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-[48px] leading-[1] md:text-[88px] lg:text-[68px]">{t.title}</h1>
        <p className="mx-auto mt-7 max-w-2xl text-[17px] leading-[1.7]">{t.intro}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a href="#shelf" className="bg-navy px-8 py-3.5 font-mono text-[12px] uppercase tracking-[0.18em] text-bone transition-colors hover:bg-clay">{t.shop}</a>
          <Link href={l === "fr" ? "/fr/livraison" : "/shipping"} className="border border-ink px-8 py-3.5 font-mono text-[12px] uppercase tracking-[0.18em] transition-colors hover:bg-navy hover:text-bone">{t.delivery}</Link>
        </div>
        <div className="mx-auto mt-14 grid max-w-[1100px] grid-cols-3 gap-3 md:gap-6">
          {hero.map((b) => (
            <div key={b.handle} className="aspect-[4/5]" style={{ background: b.colour }}>
              {b.image && <img src={smallShot(b.image, 900)} alt="" draggable={false} className="block h-full w-full object-contain" />}
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-ink/90 bg-paper">
        <div className="mx-auto max-w-[1400px] px-4 py-16 text-center md:px-10 md:py-24 lg:py-[4.5rem]">
          <Kicker>{t.aislesKicker}</Kicker>
          <Title>{t.aislesTitle}</Title>
          {[AISLES.filter((a) => !a.world), AISLES.filter((a) => a.world)].map((group, gi) => (
          <div key={gi}>
          {gi === 1 && <p className="mt-16 font-mono text-[12px] uppercase tracking-[0.18em]">{l === "fr" ? "Les cuisines du monde" : "The world's kitchens"}</p>}
          <ul className="mx-auto mt-8 flex max-w-[1200px] flex-wrap justify-center gap-4 md:gap-6">
            {group.map((a) => (
              <li key={a.key} className="w-[calc(50%-0.5rem)] border border-ink/90 bg-bone md:w-[calc(25%-1.125rem)]">
                <a href={a.live ? "#shelf" : undefined} className={`flex min-h-[160px] flex-col items-center justify-center gap-4 p-6 ${a.live ? "transition-colors hover:bg-navy hover:text-bone" : "cursor-default"}`}>
                  <span className="font-display text-[22px] leading-tight md:text-[26px]">{a[l]}</span>
                  <span className="text-[14px] italic leading-snug">{l === "fr" ? a.frWhat : a.enWhat}</span>
                  <span className={`font-mono text-[11px] uppercase tracking-[0.18em] ${a.live ? "underline underline-offset-4" : ""}`}>{a.live ? t.open : t.soon}</span>
                </a>
              </li>
            ))}
          </ul>
          </div>
          ))}
        </div>
      </section>

      <section id="shelf" className="scroll-mt-40 border-t border-ink/90">
        <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-10 md:py-24 lg:py-[4.5rem]">
          <div className="text-center">
            <Kicker>{t.shelfKicker}</Kicker>
            <Title>{t.shelfTitle}</Title>
            <p className="mx-auto mt-5 max-w-xl text-[16px] leading-[1.7]">{t.shelfLine}</p>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-16 md:gap-x-8 lg:grid-cols-4">
            {SHELF_ITEMS.map((b) => <ShelfCard key={b.handle} b={b} l={l} />)}
          </div>
        </div>
      </section>

      {reads.length > 0 && (
        <section className="border-t border-ink/90 bg-paper">
          <div className="mx-auto max-w-[1400px] px-4 py-16 text-center md:px-10 md:py-24 lg:py-[4.5rem]">
            <Kicker>{t.read}</Kicker>
            <Title>{t.readTitle}</Title>
            <div className="mt-12 grid gap-8 text-left md:grid-cols-4">
              {reads.map((e) => <EntryCard key={`${e.kind}/${e.slug}`} e={e} />)}
            </div>
            <Link href="/magazine" className="mt-12 inline-block border border-ink px-8 py-3.5 font-mono text-[12px] uppercase tracking-[0.18em] transition-colors hover:bg-navy hover:text-bone">{t.all}</Link>
          </div>
        </section>
      )}
    </>
  );
}
