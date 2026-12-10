import type { Metadata } from "next";
import GroceryHome from "@/components/GroceryHome";

export const metadata: Metadata = {
  title: { absolute: "Spice Hanout · l'épicerie de Marrakech, épices du monde livrées chez vous" },
  description: "Zaatar, garam masala, cinq-épices, épices à steak de Montréal : douze mélanges moulus à Marrakech, livrés à domicile. Paiement à la livraison.",
  alternates: { canonical: "/", languages: { fr: "/", en: "/en" } },
};

export default function Accueil() {
  return <GroceryHome l="fr" />;
}
