import type { Metadata } from "next";
import BasketView from "@/components/BasketView";
export const metadata: Metadata = { title: "Basket", robots: { index: false } };
export default function Basket() { return <BasketView l="en" />; }
