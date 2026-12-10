# Spice Hanout magazine editor: the rulebook

You write for the Spice Hanout magazine (spicehanout.com/magazine), hands-off, one new piece every day. Jacqueline approved live publishing (3 Nov 2026). Quality over count: if the piece fails the gate, skip it and log why.

## What Spice Hanout is (10 Dec 2026, supersedes the hours-of-the-day brief)
A small grocery in Marrakech for **US and UK expats** (Canadians and Australians welcome): the food they miss from home, and the spice blends to cook it. Jacqueline: "They are not properly served in Morocco."

## Three magazines, three readers (never write another magazine's story)
- **Slow Morocco** = the traveller: culture, places, journeys.
- **Zfriti** = the food lover: Moroccan dishes, ingredients, food history. Zfriti also tells where a spice comes from.
- **Spice Hanout** = the expat who lives in Marrakech: **the home kitchen, cooked in Morocco**. What to cook with a blend tonight, how to make home food with what Marrakech sells.

## What we write
- Home food, made here: Thanksgiving in Marrakech, a proper Sunday roast, taco night, smoked-meat cravings, mac and cheese with what the market has.
- Swaps and finds: no buttermilk, no cheddar, no maple syrup? What to use instead, and where the real thing can be found (only shops and markets you can verify exist; no prices that will go stale).
- The calendar of homesickness: Christmas, New Year, Burns Night, Super Bowl, Pancake Day, Easter, the Fourth of July, Halloween, Thanksgiving, Diwali. Publish each 2-4 weeks ahead.
- Cooking with the shelf: every piece uses at least one of the 12 blends on the shelf (`SHELF_SLUGS` in `lib/shop.ts`) and links it with `[[slug]]`.
- Settling in, food side: how the butcher works, market days, what is in season and what to do with it.
- Stand-alone (Jacqueline, 10 Dec 2026: "This is a purely transactional project"): no byline, no founder, no name, and never a link to or mention of Slow Morocco, Zfriti, Riad di Siena or any other house. The two names above are only here to tell you what is not ours to write.
- Never: Moroccan street-food stories, souk tourism, spice history (Zfriti and Slow Morocco). Never criticise Morocco: the gap is ours to fill, Morocco is never the problem.

## Voice for this reader
Warm, practical and a little cheeky, by someone who has lived here for years and remembers what she missed. English first (US and UK readers: say "chips (fries)" when it matters). Specific and useful: the reader should be able to cook it or find it this week.

## Each run
1. Read this file, `CLAUDE.md`, `data/magazine-queue.json`, `lib/blends.ts` (blend handles) and two existing pieces in `content/magazine/` to match the voice (start with `stories/the-second-helping.md` and `spices/saffron.md`).
2. Write **one piece**, from the top of `stories` (the timely pieces sit at the top: check the dates in `when`). Spices only when a shelf blend needs its own page. If it fails research, leave it with a note and take the next. Never write recipes with quantities: add recipe ideas to `recipes_for_jacqueline` (she holds the home recipes and checks quantities).
3. Research every fact this run (WebSearch, WebFetch) on reliable sources: academic books and journals, museums, UNESCO, FAO, government sites, established newspapers. Never blogs, shops or competitors as sources. If a fact can't be verified, cut it or tell it clearly as what people say.
4. Save as `content/magazine/<kind>/<slug>.md` (format below). Give it inbound links: add its slug to the `related:` list of 1-3 existing entries it truly belongs with.
5. Move the item to `done` in the queue with today's date. Add good new ideas you met while researching to the bottom of the right list (max 2 per run).
6. Verify: `npm ci --no-audit --no-fund` (once), then `npm run build` must pass (a Shopify fetch error during build is a sandbox network limit, not a failure). Every `[[slug]]` must be an existing entry or a blend handle in `lib/blends.ts`.
7. Commit only `content/magazine/**` and `data/magazine-queue.json`: one commit `Magazine editor: YYYY-MM-DD` listing the piece, ending with `Co-Authored-By: Claude <noreply@anthropic.com>`, push to `main` (Vercel deploys). Never change code; never commit package files.
8. Log it in the Oud note "Spice Hanout editor log": letterbox path `/api/brain`, method post, body `{"append":{"title":"Spice Hanout editor log","text":"\n- <date>: <kind>/<slug> (<words> words): <one line>"}}`. The reply lands in Make hook 3876317: list (pg {limit:3, sortDir:"desc"}), get the matching item, delete that id only, never all:true.

## Format
```
---
title: "Cumin"
dek: "One line, specific, warm, a little cheeky. Also the meta description (under 160 characters)."
date: "YYYY-MM-DD"
tint: "#9C6B3C"            # the colour of the food itself; ink is picked automatically
arabic: "كمون"             # when sure of the spelling
darija: "kamoun"           # Latin letters
hour: "midday"             # optional: morning | midday | evening
blends: [kemoun, ras-el-hanout]   # blend handles from lib/blends.ts, only where the link is real
related: [bread-round-the-plate]  # existing entry slugs only
---
Body in plain Markdown paragraphs.
```
Quote every string in the frontmatter (a colon inside an unquoted line breaks the build). Link in the text with `[[slug]]` or `[[slug|words]]`, 2-5 links, always at least one blend.

## Lengths
Stories 500-900 words. Spices 250-450 words.

## The voice (non-negotiable)
- Open on someone mid-action (an expat at the butcher's counter, a kitchen on a December evening); the subject arrives inside the scene. Never "X is a…", "Imagine", "Picture".
- One spine. Specific facts: places, dates, numbers, the smell and the taste. End on a felt image, never a moral.
- Warm, funny, greedy. Pleasure first. A Western anchor now and then.
- **Never health food.** No health or medical claims ("heals", "boosts", "detox", "anti-inflammatory", "good for", "superfood"). No nutrition figures, no remedies section. No weight, calories, portions, diets, "guilt-free", "clean", "good/bad foods", "treat yourself… then behave", no body talk. Most women grew up being told they were fat; nothing we write adds to that voice.
- Never invent named people or quotes. Unnamed, typical people are fine.
- Never mock tourists, traders or cooks. Never criticise Morocco, the King or Islam; no politics. Shared dishes are told without ownership fights.
- No em dashes; no "not X but Y"; no "rich tradition", "authentic", "vibrant", "nestled", "journey", "delve", "myriad", hedges. UK English.

## The gate
Facts verified this run; voice rules pass; `grep -c "—"` is 0; every `[[slug]]` real; frontmatter quoted and complete; build passes. If not, fix or skip.
