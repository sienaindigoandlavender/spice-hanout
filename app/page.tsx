import type { Metadata } from "next";
import GroceryHome from "@/components/GroceryHome";

export const metadata: Metadata = {
  title: { absolute: "Spice Hanout · the Marrakech grocery, spices of the world delivered" },
  description: "Za'atar, garam masala, five-spice, Montréal steak spice: twelve blends ground in Marrakech and delivered to your door. Cash on delivery.",
  alternates: { canonical: "/", languages: { en: "/", fr: "/fr" } },
};

export default function Home() {
  return <GroceryHome l="en" />;
}
