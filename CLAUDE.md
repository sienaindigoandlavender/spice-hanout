# Spice Hanout (spicehanout.com) — notes for Claude

Jacqueline's little grocery in Marrakech (since 9-10 Dec 2026; it began on 3 Nov 2026 as a spice house on headless Shopify). Next.js on Vercel, no Shopify: our own catalogue, basket and cash-on-delivery order, orders in Supabase. ENGLISH FIRST (Jacqueline, 10 Dec 2026, 19:20: "I am hoping to target the US and UK expats primarily, the French is by courtesy"; supersedes French first). Name: Spice Hanout stays (Jacqueline, 10 Dec 2026 19:33: "then we keep spicehanout", once the shop went English first; The Pantry / Le Pantry dropped). Domain spicehanout.com bought 10 Dec 2026 on Vercel ($11.90 a year, auto-renew); www.spicehanout.com serves the site, the bare domain redirects.

## The grocery (10 Dec 2026) — READ FIRST, it overrides the older sections below where they disagree
- Grocery first (Jacqueline: "Grocery first"): the home (`components/GroceryHome.tsx`) leads with the aisles (`AISLES` in `lib/shop.ts`: Spices of the world open; Single spices and herbs (cumin seeds or ground, turmeric…), Dried fruit (dates, figs, apricots, raisins), Nuts and seeds (pistachios, almonds, peanuts, sesame, pumpkin seeds), Granola, The pantry, Ready to eat shown "Soon", 10 Dec 2026), then the shelf, how it works, the magazine. The hours of the day (Morning/Midday/Evening, HourHero, the tins) are no longer the home; their code stays.
- The shelf: world blends only, twelve (`SHELF_SLUGS` in `lib/shop.ts`: zaatar, dukkah, shawarma, garam-masala, tandoori, five-spice, taco, ranch, montreal-steak, montreal-bagel, chai, pumpkin-pie), Claude's pick on her "Short shelf" answer. The ten house blends, the box and the other 80 world blends are off the shelf (code kept). Adding one: its slug in `SHELF_SLUGS` + its French words in `FR` and `INSIDE_FR`.
- Prices: the Zfriti tiers in `lib/world-notes.ts` (ground 50 g 75 DH, whole 35 g 70 DH, dear 50 g 95 DH, saffron-led 40 g 120 DH), read on the server; the browser never sets a price.
- Addresses: English `/`, `/spices/<slug>`, `/basket`, `/shipping`; French `/fr`, `/fr/epices/<slug>`, `/fr/panier`, `/fr/livraison`. Reciprocal hreflang in each page's metadata; `lib/locale.ts` (`localeOf`: anything under /fr is French) drives the header/footer language and the EN/FR switch. Old `/blends/<slug>`, `/world` and the French-first week's paths (/en, /en/spices, /epices, /panier, /livraison) redirect (`next.config.ts`). html lang is en; French pages wrap in `lang="fr"`. Magazine, about, FAQ, terms, privacy, returns, contact are still English only.
- Cards (`ShelfCard.tsx`): the picture whole (object-contain) in a 4:3 field of the spice's colour, so rows line up and nothing is cropped.
- Delivery (same as Zfriti, Jacqueline 10 Dec 2026): Marrakech only, 30 DH, free strictly over 500 DH, cash to the courier (`DELIVERY_*` in lib/shop.ts).
- Orders: basket form (`BasketView.tsx`) → `/api/order` → Supabase `shop_orders` (`supabase/migrations/001_shop_orders.sql`, Riad di Siena project, run once by Jacqueline) + email to `CONTACT_TO` (hello@zfriti.com for now) from `CONTACT_FROM` (bookings@riaddisiena.com via Resend), confirmation to the customer in their language. Numbers SH-YYMMDD-1234. If the table is missing the email still carries the order.
- The switch: `NEXT_PUBLIC_ORDERS_OPEN=true` in Vercel (then redeploy) opens the order form; until then the basket says the shop opens very soon. ORDERS OPENED 10 Dec 2026 20:16 (Jacqueline: yes), cash on delivery and PayPal, all keys in place.
- Newsletter: email to CONTACT_TO (no Shopify).
- PayPal (Jacqueline, 10 Dec 2026): the basket offers "Pay now (card or PayPal)" next to cash on delivery once `NEXT_PUBLIC_PAYPAL_CLIENT_ID` is set. `components/PayPalPay.tsx` (PayPal's buttons, EUR) → `/api/paypal/create` (prices the basket on the server, charges `eurFor(total)` = DH / `MAD_PER_EUR` 10.8, rounded up to the cent) → `/api/paypal/capture` (captures, checks status, currency and amount, then saves the order as status `paid`, payment `paypal`, and emails). Nothing is saved before the capture. Shared order logic in `lib/order.ts`. Columns from `supabase/migrations/002_shop_orders_paypal.sql`. Env: `NEXT_PUBLIC_PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `PAYPAL_ENV=live`.
- Email: sender `CONTACT_FROM` = Spice Hanout <hello@spicehanout.com> (domain in the Resend account jackieindigo21, DNS on Vercel); `RESEND_API_KEY` is that account's key.
- Shopify disconnected (10 Dec 2026): the old env vars were renamed *_UNUSED; Jacqueline cancels the Shopify store in6sgc-sh.myshopify.com herself.


- The classic look (Jacqueline, 10 Dec 2026: "Make the design more classic... like https://www.fauchon.com/"; supersedes the calm-bone look below where they differ): near-white ground `bone` #FFFDF9, `paper` #F4EFE6 bands, ink hairlines. `Header.tsx`: an ink utility bar (delivery, cash or card), the wordmark SPICE HANOUT centred in spaced Bodoni capitals with "Fine grocery" in italics under it, the menu in small spaced mono capitals between two hairlines. `GroceryHome.tsx`: centred sections, a small spaced kicker then a Bodoni title with its turn in italics, generous white space; hero with two buttons (filled ink, outlined) and three square colour fields with pictures; aisles as four framed tiles; the shelf four across (two on phones). `ShelfCard.tsx`: square picture on the spice's colour (object-contain), then centred origin, name, line, price · weight, and a full-width outlined ADD TO BASKET that fills on hover. `Promises.tsx`: the reassurance row above the footer (delivery, cash or card, ground to order, a question). The newsletter band is on paper (the yellow is gone). No Fauchon pink or branding copied: Spice Hanout keeps ink, ivory and the colours of its spices.

## The idea
- Spices for the hours of a day: **Morning, Midday, Evening**. The same rhythm as Jacqueline's work on circadian architecture (houses for rest that follow natural rhythms): Spice Hanout is the edible side of that vision.
- The brand system is meant to carry beyond spices into everything in the house: coffee, the spice boxes in the kitchen, soap, shower gel. Same rules: the hour it belongs to, the colour of what is inside, plain words, sources.
- Soul food with intention, not health food (Jacqueline, 3 Nov 2026): comfort, flavour and pleasure first, cooked and timed with care. Never diet, clean-eating, superfood or wellness talk.
- The design of everyday things: design shapes joy (the jar, the box, the label, the ritual of the hour). Joy and gluttony must be there: appetite, second helpings, bread round the plate. Never prim, never virtuous. We are not helping anyone lose weight: no calories, no portions, no guilt. Real food over the pill: dates with pumpkin seeds instead of a magnesium supplement.
- A healthy relationship with food: indulgence without guilt. Most women grew up being told they were fat; nothing we write adds to that voice (no body talk, no "good" or "bad" foods, no "treat yourself… then behave"). Calm at the table matters as much as what is on it.
- Glow and vitality only as the feeling, never as a claim. **No medical or health claims** ("heals", "boosts", "detox", "anti-inflammatory", "good for…"). Tradition is told as tradition. Where serious research exists, list it under Further reading (NIH/NCCIH, peer-reviewed reviews) and say nothing more. Every link is opened and checked before `checked: true` (`lib/blends.ts`); unchecked links stay hidden.
- Footer line everywhere: "Food, not medicine. Nothing on this site is medical advice."

## Look
- Calm: bone (#F4F0E8) and ink (#1A1714), paper (#EBE5D9) for alternate bands. Bodoni Moda (display, italics for the turn of a line), DM Sans (body), DM Mono (label facts). All bundled with @fontsource.
- Colour, yes, but restrained: **each blend has one colour, the colour of the spice itself**, as a full field on its label with a faint grain. Nothing else decorates the label: no patterns, no illustrations (the Zfriti labels were too much). The home page's band of colours is the day, in order.
- House rules: text never light grey (ink at full strength, smaller never paler); square corners; underline fields; no visible scrollbars; images can't be saved (`PhotoGuard`).

## Labels and the shop's look (3 Nov 2026)
- The label (`components/Label.tsx`): one field in the spice's colour with grain, a hairline frame, "Spice Hanout" and the hour mark (`HourMark.tsx`: the sun over a horizon, low left morning, high midday, crescent evening) at the top, Arabic and the name in Bodoni at the bottom, hour · Marrakech · weight under a rule. Type scales with the label's width (container units). The back (`face="back"`) is bone: inside, use, weight, hour, No. and Best before written by hand, care line, spicehanout.com.
- `/labels` (unlinked, noindex): every front and back at real size, 70 × 93 mm, print at 100% on A4.
- `Tin.tsx` puts the label on a brushed tin. The home opens on `HourHero.tsx`: the sky and the three tins of the hour it is in Marrakech (UTC), and the visitor can walk the day (Morning, Midday, Evening). Each hour's section has its own air (pale gold, bone, dusk).

## The world's blends (3 Nov 2026, copied from Zfriti)
- Jacqueline: repeat all of Zfriti's spice blends here, with the lifestyle pictures. `lib/world-recipes.ts` (Zfriti's `lib/blends.ts`), `lib/world-notes.ts` (use, weight, price tier), `data/world-shots.json` (one Cloudinary lifestyle picture per blend), mapped into the shelf by `lib/world.ts`. 92 blends (Zfriti's Ras el Hanout and Chermoula stay as the house blends and lend them their pictures; Za'atar's picture also goes to Moroccan Zaatar).
- All 92 are Shopify products (handle = slug, ACTIVE, Headless, picture attached), priced on Zfriti's tiers: ground 50 g 75 DH, whole/herb 35 g 70 DH, dear 50 g 95 DH, saffron-led 40 g 120 DH.
- `/world` lists them by region (`WorldCard.tsx`: picture, colour strip, name, origin, price); product pages show the picture with the tin and the back label beside it. The hour mark for a world blend is guessed from what it is for (`momentOf`).

## Help, small print and shop features (3 Nov 2026)
- Footer (`Footer.tsx`): Shop, Read, Help (shipping and taxes, returns, questions, wholesale, gifts and weddings, contact), Small print (privacy, terms). Pages `/about`, `/shipping`, `/returns`, `/faq`, `/privacy`, `/terms`, `/contact` share `components/Prose.tsx`. Seller details in `lib/company.ts` (legal name, RC, ICE, address empty until the company exists; empty fields are hidden).
- Shipping/returns policy mirrors Zfriti's (Morocco only, delivery shown at checkout, prices TTC in DH, no returns for change of mind, our mistakes replaced or refunded on a photo within 48 h). Jacqueline to confirm.
- `/contact`: underline form (`ContactForm.tsx`, `?topic=` preselects) → `/api/contact` → Resend (`RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`); without the key messages are only logged.
- From Spicewalla (Jacqueline asked for the good parts): shop by use + search on `/world` (`WorldBrowser.tsx`, `USES` in `lib/world.ts`), price per 100 g on product pages, a note on the basket (sent as the Shopify cart note), wholesale and gifts paths, the monthly letter band (`Letters.tsx` → `/api/newsletter` → Shopify customer with email marketing).

## Shelf and prices (3 Nov 2026)
- 10 blends + the box "A Whole Day" (Golden Hour, Ras el Hanout, Sweet Tagine), all ACTIVE and published to the Headless channel in Shopify (MAD).
- Prices copied from Zfriti's tin ladder (`zfriti/lib/blend-notes.ts`): ground blend 50 g 75 DH, herb 70 DH, dear ingredients (cardamom, rose, saffron pinch) 95 DH, saffron 1 g 95 DH, the box 240 DH. Change prices in Shopify only.

## The Magazine: the expat home kitchen (Jacqueline, 10 Dec 2026: "good call, expat. They are not properly served in Morocco")
- Reader: US and UK expats living in Marrakech. Subject: home food cooked in Morocco (holidays, swaps and finds, cooking with the 12 blends, settling in on the food side). Slow Morocco = the traveller, Zfriti = Moroccan food and where spices come from, Spice Hanout = what to cook tonight. Brief in `docs/magazine-editor.md`; new queue in `data/magazine-queue.json` (timely pieces first: Christmas, New Year, Burns Night, Super Bowl, Pancake Day).
- The Moroccan stories and recipes written before (21 stories, 3 recipes) are `draft: true` (parked, not deleted); their unused ideas sit in `parked_moroccan_ideas` for Zfriti. The 18 spice pages stay.

## The Magazine (3 Nov 2026, built like Zfriti's)
- Markdown in `content/magazine/{stories,spices,recipes}/<slug>.md`, read by `lib/magazine.ts` (gray-matter + remark). `draft: true` hides a file. Quote every frontmatter string (colons break YAML).
- Frontmatter: title, dek (also the meta description), date, tint (page colour = the food; ink is chosen automatically), arabic, darija, hour, blends (handles: shown "From the shelf" with Add buttons, and the entry appears on those blend pages), related; recipes add serves, time, ingredients, steps.
- Link with `[[slug]]` or `[[slug|words]]`: resolves to an entry or a blend.
- Pages `/magazine`, `/magazine/[kind]`, `/magazine/[kind]/[slug]`; JSON-LD Article or Recipe + BreadcrumbList; all in the sitemap.
- Voice: soul food with intention; open on someone mid-action; specific facts; no invented named people or quotes; no health or weight talk. Recipes need Zahra's check.

## Code
- `lib/blends.ts` — every blend: handle (= Shopify product handle), name, Arabic/Darija name, moment, colour, ink, weight, line, inside, use, story, reading.
- `lib/shopify.ts` — Storefront API (`SHOPIFY_STORE_DOMAIN`, `SHOPIFY_STOREFRONT_TOKEN`). Prices and stock come only from Shopify; without the env vars every blend shows "Soon".
- Basket in localStorage (`components/Basket.tsx`), `/api/checkout` creates a Shopify cart and sends people to Shopify's checkout.
- `robots.ts` blocks search engines until `NEXT_PUBLIC_INDEXABLE=true`.
- Spice names in Darija can later link to darija.io.

- Voice (Jacqueline, 23 Nov 2026): light, never pompous. No educating, no lecturing, no sermons. House rule for every site.

- The voice is law (Jacqueline, 26 Nov 2026; also in the Oud note "The voice (law)"). I share my knowledge and my love of Morocco with the reader as a friend, never a pompous guide: genuine, here to share the joy and the information that delight. The voice is the Queen of Wands, the Empress, the High Priestess and the Inner Child (not the Fool). Never soften, erase or play small: sovereign, bowing to no one; the content is authority, not asking permission or to be liked. Laughter and fun are part of the joy, never fear and never a way to soften. Authentic and raw, never hurtful, no political correctness or awkwardness; the real, not the shiny and palatable. Call out the bullshit without throwing anyone shade or under the bus. NEVER criticise Morocco in any way, no subtle digs, no religion, no political stance: always on Morocco's side. If a line makes the writer sound like an asshole, it is the wrong energy. House rule for every site.

- French is PARKED (Jacqueline, 10 Dec 2026 19:33: "english first, when it's done we do the french version"): the /fr pages stay in the code but are hidden (`SHOW_FR = false` in lib/locale.ts: no EN/FR switch, no hreflang, not in the sitemap, noindex via app/fr/layout.tsx). Build and polish the English shop; the French pass comes after.
- French first (9 Dec 2026) was REVERSED on 10 Dec 2026: English first for US and UK expats, French by courtesy. New copy is written in English first, then French.
- Her name is Jacqueline P. Ng (Jacqueline, 10 Dec 2026: "use P. and this P is real"; supersedes "Jacqueline Ng" above): bylines, footers, metadata, llms and the Person schema (name "Jacqueline P. Ng", alternateName ["Jacqueline Ng"], homeLocation Marrakech, @id https://www.slowmorocco.com/about#founder), so a search for "Jacqueline Ng Marrakech" still finds her. Never Malika.
