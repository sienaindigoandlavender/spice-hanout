import type { Metadata } from "next";
import Link from "next/link";
import { Page, Section } from "@/components/Prose";
import { DELIVERY_FEE_DH, FREE_DELIVERY_OVER_DH } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Delivery and payment",
  description: `Spice Hanout delivers in Marrakech: ${DELIVERY_FEE_DH} DH, free over ${FREE_DELIVERY_OVER_DH} DH. Cash on delivery, prices in dirhams with all taxes included.`,
  alternates: { canonical: "/shipping", languages: { en: "/shipping", fr: "/fr/livraison" } },
};

export default function Shipping() {
  return (
    <div lang="en">
      <Page kicker="Help" title={<>Delivery <em>and payment</em></>} updated="10 December 2026" intro="Every order is packed by hand in Marrakech. The price you see is the price you pay, taxes included.">
        <Section title="Where we deliver"><p>Marrakech, for now. Other cities come later.</p></Section>
        <Section title="What it costs"><p>{DELIVERY_FEE_DH} DH an order. Delivery is free once your basket is over {FREE_DELIVERY_OVER_DH} DH.</p></Section>
        <Section title="Paying"><p>In cash, to the courier, when it arrives. No account to create, no card.</p></Section>
        <Section title="On the day"><p>The courier calls before coming. Open the parcel in front of them: if it is damaged or not your order, refuse it and tell us; we send it again.</p></Section>
        <Section title="Taxes"><p>Every price is in Moroccan dirhams and includes all taxes (TTC). Nothing is added later.</p></Section>
        <Section title="Something wrong?"><p>No returns for a change of mind. Our mistake? Send us a photo within 48 hours and we replace or refund. See <Link href="/returns">returns</Link>.</p></Section>
      </Page>
    </div>
  );
}
