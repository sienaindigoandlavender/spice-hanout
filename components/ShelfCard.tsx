import Link from "next/link";
import { type Locale, type ShelfItem, nameOf, lineOf, originOf, productHref } from "@/lib/shop";
import { AddButton } from "./Basket";
import { smallShot } from "./WorldCard";

// A card on the grocery shelf: the picture whole (object-contain, never cropped) in a 4:3 field of the spice's colour so the rows line up, a strip of the spice's colour,
// the name, where it comes from, the price and the button.
export default function ShelfCard({ b, l }: { b: ShelfItem; l: Locale }) {
  const name = nameOf(b, l);
  return (
    <div className="group flex flex-col">
      <Link href={productHref(b.handle, l)} className="block">
        <div className="aspect-[4/3]" style={{ background: b.colour }}>
          {b.image && <img src={smallShot(b.image)} alt={name} loading="lazy" draggable={false} className="block h-full w-full object-contain transition-opacity duration-700 group-hover:opacity-90" />}
        </div>
        <div className="h-1.5 w-full" style={{ background: b.colour }} />
        <div className="mt-4 flex items-baseline justify-between gap-3">
          <p className="font-display text-[22px] leading-tight group-hover:italic md:text-[26px]">{name}</p>
          <p className="shrink-0 font-mono text-[13px]">{b.weight}</p>
        </div>
        <p className="mt-1 font-mono text-[12px] uppercase tracking-[0.12em]">{originOf(b, l)}</p>
        <p className="mt-2 text-[15px] leading-[1.5]">{lineOf(b, l)}</p>
      </Link>
      <div className="mt-auto pt-5"><AddButton handle={b.handle} price={b.price} fr={l === "fr"} small /></div>
    </div>
  );
}
