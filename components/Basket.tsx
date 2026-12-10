"use client";
import { createContext, useContext, useEffect, useState } from "react";

// The basket lives in this browser (localStorage). The order is placed on our own site, cash on delivery.
type Line = { handle: string; qty: number };
const KEY = "sh-basket-v1";
const Ctx = createContext<{ lines: Line[]; add: (h: string) => void; set: (h: string, q: number) => void; clear: () => void }>({
  lines: [], add: () => {}, set: () => {}, clear: () => {},
});

export function BasketProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  useEffect(() => {
    try { setLines(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch {}
  }, []);
  const save = (l: Line[]) => {
    setLines(l);
    try { localStorage.setItem(KEY, JSON.stringify(l)); } catch {}
  };
  const add = (h: string) => {
    const f = lines.find((l) => l.handle === h);
    save(f ? lines.map((l) => (l.handle === h ? { ...l, qty: l.qty + 1 } : l)) : [...lines, { handle: h, qty: 1 }]);
  };
  const set = (h: string, q: number) => save(q <= 0 ? lines.filter((l) => l.handle !== h) : lines.map((l) => (l.handle === h ? { ...l, qty: Math.min(24, q) } : l)));
  return <Ctx.Provider value={{ lines, add, set, clear: () => save([]) }}>{children}</Ctx.Provider>;
}

export const useBasket = () => useContext(Ctx);

// The basket icon (Jacqueline, 10 Dec 2026): flat, geometric, ours alone (not the woven basket of Zfriti or I&L).
// A trapezoid body in navy, a thin arc handle, one vanilla slot; the count in a small navy circle.
export function BasketIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M9.5 12.5a6.5 6.5 0 0 1 13 0" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 12.5h24l-2.6 14H6.6z" fill="currentColor" />
      <path d="M8 17.5h16" stroke="var(--color-bone)" strokeWidth="1.4" />
    </svg>
  );
}

export function BasketCount({ fr = true }: { fr?: boolean }) {
  const { lines } = useBasket();
  const n = lines.reduce((s, l) => s + l.qty, 0);
  const word = fr ? "Panier" : "Basket";
  return (
    <span className="relative inline-flex text-navy" aria-label={n > 0 ? `${word}, ${n}` : word} title={word}>
      <BasketIcon />
      {n > 0 && <span className="absolute -right-2 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-navy px-1 font-sans text-[10px] leading-none text-bone">{n}</span>}
    </span>
  );
}

export function AddButton({ handle, price, fr = true, small = false }: { handle: string; price?: number; fr?: boolean; small?: boolean }) {
  const { add } = useBasket();
  const [done, setDone] = useState(false);
  const pad = small ? "px-4 py-2.5 text-[14px]" : "px-7 py-3.5 text-[15px]";
  if (!price) return <span className={`inline-block border border-ink ${pad}`}>{fr ? "Bientôt" : "Soon"}</span>;
  return (
    <button
      onClick={(e) => { e.preventDefault(); add(handle); setDone(true); setTimeout(() => setDone(false), 1600); }}
      className={small ? `w-full border border-ink font-mono text-[11px] uppercase tracking-[0.18em] transition-colors hover:bg-navy hover:text-bone ${done ? "bg-navy text-bone" : ""} px-4 py-3` : `bg-navy text-bone hover:bg-clay transition-colors ${pad}`}
    >
      {done ? (fr ? "Dans le panier" : "In the basket") : small ? (fr ? "Ajouter au panier" : "Add to basket") : fr ? `Ajouter au panier · ${price} DH` : `Add to basket · ${price} DH`}
    </button>
  );
}
