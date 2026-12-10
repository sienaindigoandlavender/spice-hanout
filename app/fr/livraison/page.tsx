import type { Metadata } from "next";
import Link from "next/link";
import { Page, Section } from "@/components/Prose";
import { DELIVERY_FEE_DH, FREE_DELIVERY_OVER_DH } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Livraison et paiement",
  description: `Spice Hanout livre à Marrakech : ${DELIVERY_FEE_DH} DH, offerte dès ${FREE_DELIVERY_OVER_DH} DH. Paiement en espèces à la livraison, prix TTC en dirhams.`,
  alternates: { canonical: "/fr/livraison", languages: { en: "/shipping", fr: "/fr/livraison" } },
};

export default function Livraison() {
  return (
    <div lang="fr"><Page kicker="Aide" title={<>Livraison <em>et paiement</em></>} intro="Chaque commande est préparée à la main à Marrakech. Le prix affiché est le prix payé, taxes comprises.">
      <Section title="Où nous livrons">
        <p>À Marrakech, pour le moment. Les autres villes viendront plus tard.</p>
      </Section>
      <Section title="Ce que ça coûte">
        <p>{DELIVERY_FEE_DH} DH par commande. La livraison est offerte dès que votre panier dépasse {FREE_DELIVERY_OVER_DH} DH.</p>
      </Section>
      <Section title="Le paiement">
        <p>En espèces, au livreur, à la réception. Pas de compte à créer, pas de carte bancaire.</p>
      </Section>
      <Section title="Le jour de la livraison">
        <p>Le livreur vous appelle avant de venir. Ouvrez le colis devant lui : s&apos;il est abîmé ou si ce n&apos;est pas votre commande, refusez-le et prévenez-nous, nous vous la renvoyons.</p>
      </Section>
      <Section title="Les taxes">
        <p>Tous les prix sont en dirhams marocains, toutes taxes comprises (TTC). Rien ne s&apos;ajoute ensuite.</p>
      </Section>
      <Section title="Un souci ?">
        <p>Pas de retour pour un changement d&apos;avis. Une erreur de notre part ? Envoyez-nous une photo dans les 48 heures et nous remplaçons ou remboursons. <Link href="/contact">Écrivez-nous</Link>.</p>
      </Section>
    </Page></div>
  );
}
