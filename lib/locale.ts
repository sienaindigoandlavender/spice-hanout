// Which language a path is in, and its twin in the other language. French is the default (Jacqueline, 9 Dec 2026).
import type { Locale } from "./shop";

const PAIRS: [string, string][] = [["/", "/en"], ["/panier", "/basket"], ["/livraison", "/shipping"]];

export function localeOf(path: string): Locale {
  if (path === "/" || path.startsWith("/epices") || path === "/panier" || path === "/livraison") return "fr";
  return "en";
}

export function twinOf(path: string): string {
  if (path.startsWith("/epices/")) return path.replace("/epices/", "/en/spices/");
  if (path.startsWith("/en/spices/")) return path.replace("/en/spices/", "/epices/");
  for (const [fr, en] of PAIRS) {
    if (path === fr) return en;
    if (path === en) return fr;
  }
  return localeOf(path) === "fr" ? "/en" : "/";
}
