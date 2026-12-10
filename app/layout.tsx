import type { Metadata } from "next";
import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/jost";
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
        {/* Stand-alone (Jacqueline, 10 Dec 2026): no founder, no link to her other houses. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Organization", "@id": "https://www.spicehanout.com/#organization", "name": "Spice Hanout", "url": "https://www.spicehanout.com"}) }} />
      </body>
    </html>
  );
}
