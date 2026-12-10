// Which language a path is in, and its twin in the other language.
// English is the default: the shop is for US and UK expats first, French by courtesy (Jacqueline, 10 Dec 2026).
import type { Locale } from "./shop";

/** The French version is parked until the English shop is done: no switch, no hreflang, not in the sitemap, noindex. Flip to true to open it. */
export const SHOW_FR = false;

const PAIRS: [string, string][] = [["/", "/fr"], ["/basket", "/fr/panier"], ["/shipping", "/fr/livraison"]];

export function localeOf(path: string): Locale {
  return path === "/fr" || path.startsWith("/fr/") ? "fr" : "en";
}

export function twinOf(path: string): string {
  if (path.startsWith("/spices/")) return path.replace("/spices/", "/fr/epices/");
  if (path.startsWith("/fr/epices/")) return path.replace("/fr/epices/", "/spices/");
  for (const [en, fr] of PAIRS) {
    if (path === en) return fr;
    if (path === fr) return en;
  }
  return localeOf(path) === "fr" ? "/" : "/fr";
}
