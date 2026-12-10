// Spice Hanout, the little grocery (Jacqueline, 9-10 Dec 2026): no Shopify. Our own catalogue,
// our own basket, cash on delivery in Marrakech. English first (US and UK expats, Jacqueline 10 Dec 2026), French by courtesy.
//
// The shelf (10 Dec 2026): the world's blends only, a short shelf of twelve (Jacqueline: "Short shelf").
// The house blends and the other world blends stay in the code but are off the shelf.
// To put a blend on the shelf, add its slug to SHELF_SLUGS and its French words to FR.
// Prices come from the tiers in lib/world-notes.ts (the Zfriti ladder), in dirhams TTC, read here on the server.

import { WORLD } from "./world";
import type { Blend } from "./blends";
import { blendNote } from "./world-notes";

export type Locale = "fr" | "en";

export const SHELF_SLUGS = [
  "zaatar", "dukkah", "shawarma", "garam-masala", "tandoori", "five-spice",
  "taco", "ranch", "montreal-steak", "montreal-bagel", "chai", "pumpkin-pie",
] as const;

// Delivery, copied from Zfriti (Jacqueline, 10 Dec 2026: "Same as Zfriti"): Marrakech only for now,
// flat 30 DH, free on orders strictly over 500 DH, cash to the courier.
export const DELIVERY_FEE_DH = 30;
export const FREE_DELIVERY_OVER_DH = 500;
export const DELIVERY_CITIES = ["Marrakech"];
export const deliveryFor = (subtotal: number) => (subtotal > FREE_DELIVERY_OVER_DH ? 0 : DELIVERY_FEE_DH);

// PayPal does not take dirhams: online payments are charged in euros at the house rate (the same 10.8 DH = €1 as Zfriti's Table).
export const MAD_PER_EUR = 10.8;
export const eurFor = (dh: number) => Math.ceil((dh / MAD_PER_EUR) * 100) / 100;

/** The switch: orders are taken only when NEXT_PUBLIC_ORDERS_OPEN=true in Vercel. Until then the basket says "soon". */
export const ORDERS_OPEN = process.env.NEXT_PUBLIC_ORDERS_OPEN === "true";

// The aisles of the grocery. Only the spices are open; the rest show as "soon" so the shop reads as an épicerie.
export const AISLES: { key: string; fr: string; en: string; frWhat: string; enWhat: string; live: boolean; world?: true }[] = [
  { key: "epices", fr: "Épices du monde", en: "Spices of the world", frWhat: "Douze mélanges, moulus à la commande", enWhat: "Twelve blends, ground to order", live: true },
  { key: "simples", fr: "Épices et herbes", en: "Single spices and herbs", frWhat: "Cumin en graines ou moulu, curcuma, paprika, origan", enWhat: "Cumin seeds or ground, turmeric, paprika, oregano", live: false },
  { key: "fruits-secs", fr: "Fruits secs", en: "Dried fruit", frWhat: "Dattes, figues, abricots, raisins", enWhat: "Dates, figs, apricots, raisins", live: false },
  { key: "noix", fr: "Noix et graines", en: "Nuts and seeds", frWhat: "Pistaches, amandes, cacahuètes, sésame, graines de courge", enWhat: "Pistachios, almonds, peanuts, sesame, pumpkin seeds", live: false },
  { key: "snacks", fr: "À grignoter", en: "Snacks", frWhat: "Amandes barbecue, amandes au romarin, et d'autres à venir", enWhat: "Barbecue almonds, rosemary almonds, and more to come", live: false },
  { key: "beurres", fr: "Beurres de noix", en: "Nut butters", frWhat: "Cacahuète, noix mélangées, crème de pistache", enWhat: "Peanut butter, mixed nuts, pistachio cream", live: false },
  { key: "confitures", fr: "Confitures", en: "Jams", frWhat: "Fraise et mandarine en ce moment, puis au fil des saisons", enWhat: "Strawberry and tangerine right now, then with the seasons", live: false },
  { key: "granola", fr: "Granola", en: "Granola", frWhat: "Pour le matin, avec du yaourt ou du lait", enWhat: "For breakfast, with yoghurt or milk", live: false },
  { key: "piquant", fr: "Sauces piquantes", en: "Hot sauces", frWhat: "Sriracha, chipotle, habanero, et les autres", enWhat: "Sriracha, chipotle, habanero and friends", live: false },
  { key: "usa", fr: "Cuisine américaine", en: "American", frWhat: "Sirop d'érable, pancakes, mac and cheese", enWhat: "Maple syrup, pancake mix, mac and cheese", live: false, world: true },
  { key: "uk", fr: "Cuisine britannique", en: "British", frWhat: "Haricots à la tomate, sauce brune, crème anglaise", enWhat: "Baked beans, brown sauce, custard", live: false, world: true },
  { key: "chine", fr: "Cuisine chinoise", en: "Chinese", frWhat: "Sauce soja, huile pimentée, nouilles", enWhat: "Soy sauce, chilli oil, noodles", live: false, world: true },
  { key: "japon-coree", fr: "Japon et Corée", en: "Japanese and Korean", frWhat: "Miso, gochujang, nori", enWhat: "Miso, gochujang, nori", live: false, world: true },
  { key: "inde", fr: "Cuisine indienne", en: "Indian", frWhat: "Chutneys, pickles, basmati", enWhat: "Chutneys, pickles, basmati", live: false, world: true },
  { key: "mexique", fr: "Cuisine mexicaine", en: "Mexican", frWhat: "Tortillas, salsas, chipotle", enWhat: "Tortillas, salsas, chipotle", live: false, world: true },
  { key: "italie", fr: "Cuisine italienne", en: "Italian", frWhat: "Pâtes, pesto, tomates San Marzano", enWhat: "Pasta, pesto, San Marzano tomatoes", live: false, world: true },
  { key: "france", fr: "Cuisine française", en: "French", frWhat: "Tapenade, moutarde de Dijon, cornichons", enWhat: "Tapenade, Dijon mustard, cornichons", live: false, world: true },
  { key: "epicerie", fr: "L'épicerie", en: "The pantry", frWhat: "Ce qui manque loin de chez soi", enWhat: "What you miss from home", live: false },
  { key: "plats", fr: "Plats à emporter", en: "Ready to eat", frWhat: "Cuisinés ici, à réchauffer chez vous", enWhat: "Cooked here, warmed at home", live: false },
];

// French words for the shelf, written for the French reader (vous, no literal translation).
// `use` overrides an English use line where lib/world-notes.ts has none.
const FR: Record<string, { name: string; origin: string; line: string; use: string; useEn?: string }> = {
  zaatar: { name: "Zaatar", origin: "Palestine et Liban", line: "Thym sauvage, sumac et sésame. Le petit-déjeuner du Levant, avec du pain et de l'huile d'olive, depuis toujours.", use: "Sur une galette badigeonnée d'huile, sur le labneh, les œufs au plat, les tomates du marché.", useEn: "On flatbread brushed with oil, on labneh, fried eggs, market tomatoes." },
  dukkah: { name: "Dukkah", origin: "Égypte", line: "Le pain dans l'huile, puis dans le dukkah. Les Égyptiens ont réglé la question de l'apéritif il y a bien longtemps.", use: "Avec du pain et de l'huile d'olive, sur une salade, une soupe, un avocat, un poisson grillé.", useEn: "With bread and olive oil, on salads, soups, avocado, grilled fish." },
  shawarma: { name: "Épices shawarma", origin: "Le Levant", line: "La raison pour laquelle la rue sent si bon à onze heures du soir.", use: "Sur des cuisses de poulet avec du yaourt et du citron, une nuit au frais, puis au four bien chaud.", useEn: "Rub into chicken thighs with yoghurt and lemon, a night in the fridge, then a hot oven." },
  "garam-masala": { name: "Garam masala", origin: "Inde du Nord", line: "Le mélange qui réchauffe, ajouté à la fin, quand le plat est déjà réussi.", use: "À la fin, pas au début : une cuillère à café sur le curry dans ses deux dernières minutes." },
  tandoori: { name: "Tandoori masala", origin: "Pendjab", line: "Le rouge vient du piment du Cachemire, pas d'un colorant, quoi qu'en dise le restaurant.", use: "Mélangé au yaourt avec de l'ail et du gingembre, pour le poulet, le chou-fleur ou les crevettes.", useEn: "Stirred into yoghurt with garlic and ginger, for chicken, cauliflower or prawns." },
  "five-spice": { name: "Cinq-épices chinois", origin: "Chine du Sud", line: "Sucré, acide, amer, salé, piquant : toute la théorie du goût dans une cuillère à café.", use: "Canard rôti, bœuf braisé, aubergines laquées ; une demi-cuillère suffit pour un kilo." },
  taco: { name: "Épices tacos", origin: "Nord du Mexique", line: "La version honnête du sachet : les piments d'abord, le sel en dernier.", use: "Dans le bœuf ou le poulet haché, sur les haricots noirs, le maïs grillé, les frites.", useEn: "In minced beef or chicken, on black beans, grilled corn, chips." },
  ranch: { name: "Épices ranch", origin: "Californie", line: "Une sauce devenue assaisonnement, devenue habitude nationale. Pour ceux qui en rêvent depuis Marrakech.", use: "Dans un yaourt épais ou de la mayonnaise pour la sauce ; sur les pommes de terre rôties et le pop-corn.", useEn: "Into thick yoghurt or mayonnaise for the dressing; on roast potatoes and popcorn." },
  "montreal-steak": { name: "Épices à steak de Montréal", origin: "Québec", line: "Gros grains de poivre, coriandre et aneth, tout droit des delis à smoked meat du boulevard Saint-Laurent.", use: "À presser sur un steak épais avant le gril : grossier, salé, poivré." },
  "montreal-bagel": { name: "Épices à bagel de Montréal", origin: "Québec", line: "Tout ce qui tombe d'un bagel, gardé précieusement.", use: "Sésame et pavot pour la pâte ; aussi sur la courge rôtie, les salades et le fromage frais." },
  chai: { name: "Épices chai", origin: "Inde", line: "Cardamome, gingembre et un coup de poivre dans le thé au lait, à chaque gare de la ligne.", use: "Une cuillère à café dans le thé noir et le lait qui frémissent, sucre à votre goût ; aussi dans le porridge.", useEn: "A teaspoon in simmering black tea and milk, sugar to taste; also in porridge." },
  "pumpkin-pie": { name: "Épices pumpkin pie", origin: "Nouvelle-Angleterre", line: "La cannelle mène, le gingembre discute, le clou et la muscade tranchent.", use: "La tarte au potiron, évidemment ; aussi le porridge, le gâteau aux pommes, un latte si vous y tenez." },
};


// What is inside, in French (from the English recipe in lib/world-recipes.ts).
const INSIDE_FR: Record<string, string> = {
  zaatar: "Thym sauvage, sumac, sésame grillé, sel",
  dukkah: "Noisettes grillées, graines de coriandre, cumin, sésame grillé, poivre noir, sel",
  shawarma: "Cumin, coriandre, paprika, curcuma, piment de la Jamaïque, cannelle, cardamome, poivre noir, ail, clou de girofle",
  "garam-masala": "Cardamome verte, cannelle, clou de girofle, cumin noir, poivre noir, muscade, macis, laurier",
  tandoori: "Piment du Cachemire, coriandre, cumin, ail, gingembre, feuilles de fenugrec, garam masala, sel noir, curcuma",
  "five-spice": "Badiane, poivre du Sichuan, casse, clou de girofle, graines de fenouil",
  taco: "Piment ancho, cumin, paprika, origan mexicain, ail, oignon, coriandre, piment de Cayenne",
  ranch: "Aneth séché, persil, ciboulette, ail, oignon, poivre noir, babeurre en poudre, sel",
  "montreal-steak": "Poivre noir, graines de coriandre, graines d'aneth, ail, oignon, paprika, flocons de piment, gros sel",
  "montreal-bagel": "Sésame, graines de pavot, oignon séché, ail séché, carvi, gros sel",
  chai: "Cardamome verte, gingembre, cannelle, clou de girofle, poivre noir, fenouil, badiane",
  "pumpkin-pie": "Cannelle, gingembre, muscade, piment de la Jamaïque, clou de girofle",
};

const PRICE: Record<string, string> = Object.fromEntries(SHELF_SLUGS.map((s) => [s, blendNote(s).price]));

export type ShelfItem = Blend & { price: number; fr: { name: string; origin: string; line: string; use: string; inside: string[] } };

export const SHELF_ITEMS: ShelfItem[] = SHELF_SLUGS.map((slug) => {
  const b = WORLD.find((x) => x.handle === slug);
  if (!b) return null;
  const fr = FR[slug];
  const price = Number(PRICE[slug]);
  return { ...b, use: b.use.length ? b.use : fr.useEn ? [fr.useEn] : [], price, fr: { name: fr.name, origin: fr.origin, line: fr.line, use: fr.use, inside: (INSIDE_FR[slug] || "").split(",").map((x) => x.trim()).filter(Boolean) } };
}).filter(Boolean) as ShelfItem[];

export const shelfItem = (slug: string) => SHELF_ITEMS.find((b) => b.handle === slug);
export const onShelf = (slug: string) => SHELF_ITEMS.some((b) => b.handle === slug);

// The words of each item in a locale.
export const nameOf = (b: ShelfItem, l: Locale) => (l === "fr" ? b.fr.name : b.name);
export const lineOf = (b: ShelfItem, l: Locale) => (l === "fr" ? b.fr.line : b.line);
export const originOf = (b: ShelfItem, l: Locale) => (l === "fr" ? b.fr.origin : b.origin ?? "");
export const useOf = (b: ShelfItem, l: Locale) => (l === "fr" ? b.fr.use : b.use[0] ?? "");

export const insideOf = (b: ShelfItem, l: Locale) => (l === "fr" ? b.fr.inside : b.inside.map((i) => i.name));

export const dh = (n: number) => `${n} DH`;

/** "150 DH / 100 g" from a price and a weight like "50 g". */
export function perHundred(price: number, weight: string): string | null {
  const g = weight.match(/([\d.]+)\s*g\b/);
  if (!price || !g) return null;
  return `${Math.round((price / parseFloat(g[1])) * 100)} DH / 100 g`;
}

// Product page addresses: English at /spices/<slug> (US and UK expats first), French at /fr/epices/<slug>.
export const productHref = (slug: string, l: Locale) => (l === "fr" ? `/fr/epices/${slug}` : `/spices/${slug}`);
export const basketHref = (l: Locale) => (l === "fr" ? "/fr/panier" : "/basket");

