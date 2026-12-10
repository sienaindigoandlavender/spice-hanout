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
  return b ? { title: `${b.name}, ${b.weight}`, description: b.line, alternates: { canonical: `/en/spices/${slug}`, languages: { fr: `/epices/${slug}`, en: `/en/spices/${slug}` } } } : {};
}

export default async function Spice({ params }: { params: Promise<{ slug: string }> }) {
  const b = shelfItem((await params).slug);
  if (!b) notFound();
  return (
    <div lang="en">
      <ProductView b={b} l="en" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd(b, "en", SITE)) }} />
    </div>
  );
}
