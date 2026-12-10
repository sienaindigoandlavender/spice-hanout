import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SHELF_ITEMS, shelfItem } from "@/lib/shop";
import ProductView, { productLd } from "@/components/ProductView";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.spicehanout.com";
export const dynamicParams = false;
export const generateStaticParams = () => SHELF_ITEMS.map((b) => ({ slug: b.handle }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = shelfItem(slug);
  return b ? { title: `${b.fr.name}, ${b.weight}`, description: b.fr.line, alternates: { canonical: `/fr/epices/${slug}`, languages: { en: `/spices/${slug}`, fr: `/fr/epices/${slug}` } } } : {};
}

export default async function Epice({ params }: { params: Promise<{ slug: string }> }) {
  const b = shelfItem((await params).slug);
  if (!b) notFound();
  return (
    <div lang="fr">
      <ProductView b={b} l="fr" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd(b, "fr", SITE)) }} />
    </div>
  );
}
