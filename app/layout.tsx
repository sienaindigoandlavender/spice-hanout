import type { Metadata } from "next";
import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/dm-sans";
import "@fontsource/dm-mono/400.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Letters from "@/components/Letters";
import Promises from "@/components/Promises";
import PhotoGuard from "@/components/PhotoGuard";
import { BasketProvider } from "@/components/Basket";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.spicehanout.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Spice Hanout · the Marrakech grocery", template: "%s · Spice Hanout" },
  description: "The food you miss from home, delivered in Marrakech. Cash on delivery.",
  openGraph: { type: "website", siteName: "Spice Hanout", locale: "en_GB" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="text-[16px] leading-relaxed">
        <BasketProvider>
          <PhotoGuard />
          <Header />
          <main>{children}</main>
          <Promises />
          <Letters />
          <Footer />
        </BasketProvider>
        {/* Founder (Jacqueline, 24 Nov 2026): the same Person as on Slow Morocco, Zfriti and Riad di Siena, so search and AI answers name her. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Organization", "@id": "https://www.spicehanout.com/#organization-founder", "name": "Spice Hanout", "url": "https://www.spicehanout.com", "founder": {"@type": "Person", "@id": "https://www.slowmorocco.com/about#founder", "name": "Jacqueline P. Ng", "alternateName": ["Jacqueline Ng"], "jobTitle": "Founder", "url": "https://www.slowmorocco.com/about#founder"}}) }} />
      </body>
    </html>
  );
}
