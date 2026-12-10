import type { Metadata } from "next";
import BasketView from "@/components/BasketView";
export const metadata: Metadata = { title: "Panier", robots: { index: false } };
export default function Panier() { return <BasketView l="fr" />; }
