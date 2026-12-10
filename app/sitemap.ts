import type { MetadataRoute } from "next";
import { SHELF_ITEMS } from "@/lib/shop";
import { KINDS, allEntries } from "@/lib/magazine";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.spicehanout.com";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "", "/fr", "/fr/livraison", "/shipping", "/notes", "/magazine", "/about", "/contact", "/returns", "/faq", "/privacy", "/terms",
    ...SHELF_ITEMS.flatMap((b) => [`/spices/${b.handle}`, `/fr/epices/${b.handle}`]),
    ...KINDS.map((k) => `/magazine/${k}`),
    ...allEntries().map((e) => `/magazine/${e.kind}/${e.slug}`),
  ].map((p) => ({ url: `${SITE}${p}` }));
}
