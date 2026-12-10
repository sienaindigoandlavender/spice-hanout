import Link from "next/link";
import { type Locale, type ShelfItem, nameOf, lineOf, originOf, productHref } from "@/lib/shop";
import { AddButton } from "./Basket";
import { smallShot } from "./WorldCard";

// A classic shop card (Fauchon as the reference): the picture whole (object-contain, never cropped) on the spice's colour,
// then everything centred: where it comes from, the name, one line, the price, and the button.
export default function ShelfCard({ b, l }: { b: ShelfItem; l: Locale }) {
  const name = nameOf(b, l);
  return (
    <div className="group flex flex-col text-center">
      <Link href={productHref(b.handle, l)} className="block">
        <div className="aspect-square" style={{ background: b.colour }}>
          {b.image && <img src={smallShot(b.image)} alt={name} loading="lazy" draggable={false} className="block h-full w-full object-contain transition-opacity duration-700 group-hover:opacity-90" />}
        </div>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em]">{originOf(b, l)}</p>
        <p className="mt-2 font-display text-[24px] leading-tight group-hover:italic md:text-[26px]">{name}</p>
        <p className="mx-auto mt-2 max-w-[30ch] text-[14px] leading-[1.5]">{lineOf(b, l)}</p>
        <p className="mt-3 text-[15px]">{b.price} DH <span className="font-mono text-[12px]">· {b.weight}</span></p>
      </Link>
      <div className="mt-auto pt-5"><AddButton handle={b.handle} price={b.price} fr={l === "fr"} small /></div>
    </div>
  );
}
