# Single Post Design — Universal Kit (ToiletBuyGuide)

**Universal** — this one design works for ALL 6 article types. Same classes,
same sizes, same boxes everywhere. No separate design per type.

## Files in this folder

| File | What it is |
|---|---|
| `single-post.css` | All single-post CSS extracted from `assets/style.css` (167 rules). Typography, comparison table, product cards, winner box, Key Features box, spec line, sidebar, share, Play Voice, related posts. |
| `single-post-template.html` | Full single-post HTML skeleton. Copy it for any new article, fill the `[brackets]`, delete the sections your type does not use. |
| `README.md` | This file. |

## The 6 article types — one design

| Type | Sections used |
|---|---|
| Info Article | Intro, H2 sections, FAQ, share, Play Voice x2, sidebar, related |
| Troubleshooting | Intro, diagnostic H2 sections, matrix table, FAQ, share, Play Voice x2, sidebar, related |
| Buying Guide | Intro, criteria H2 sections (5 bullets each), FAQ, share, Play Voice x2, sidebar, related — 100% price-free |
| Single Product Review | Intro, product card (1 product), How We Evaluated, FAQ, share, Play Voice x2, sidebar, related |
| Product Roundup | Intro, comparison table, How We Evaluated, product cards (4-10), In-Depth Analysis, buying-guide H2s, winner box, Final Verdict, FAQ, share, Play Voice x2, sidebar, related |
| Product Comparison | Intro, comparison table (2 products), product cards (2), In-Depth Analysis, FAQ, share, Play Voice x2, sidebar, related |

## Font sizes (cookware model — audit 2026-12-11, affordablekitchenguide.com)

- Body **17px**, weight 400, line-height 1.7-1.8, system sans
- Headings **Georgia, "Times New Roman", Times, serif**, weight 700, line-height 1.18
- H1 **36px** · H2 **30px** · H3 **24px** · H4 20px · H5 18px · H6 16px
- Product card title H2 **23px**, weight 800
- Comparison table base **14px** · header 11.5px/800 uppercase · badge 10.5px/800 uppercase · rating 11.5px/800 · product-name link 15.5px/700 · table button 12.5px/800
- Card intro **15px** · spec line **14px** muted · feature items **14px** · best-for text 14px/500 · why text 14.5px · card section headings 11.5px/800 uppercase · middle button 13.5px/800 · bottom button 15px/800 · winner button 14px/800
- Homepage card title 20px/700 Georgia · excerpt 17px · sidebar links 17px · widget titles ~24px Georgia 700 · menu 15.2px/600 · tagline 16px Georgia italic · footer brand 28px Georgia 700 · copyright 16px
- Related posts: title **24px** Georgia 700 · meta **13px** (Category · By Emma Rose)

## Neat & clean rules (hard — from the 2026-12-11 prompt fixes)

- Paragraphs max **2-3 sentences**, one idea per paragraph. No dense walls of text.
- Product intro = **1 short paragraph** (bold product name + bold keyword in sentence 1, no spec dump). Specs go in a separate `<p class="tbg-spec-line">`, `·` separated.
- Key Features MUST be inside `<div class="tbg-keyfeat">` (light box + icon).
- Best For = green box, Pros/Cons = green/red two-column boxes, Why = amber box.
- Comparison table Pick column MUST have rank + the product's own **88×88 thumbnail**. Never rank-only, never a shared image, never a placeholder in final articles.
- Product photos: take from **Amazon**, lightly edit/crop to **800×500**, save locally, never hotlink. Feature image from Bing, **1200×675**.
- Full product names (brand + product + model number), never truncated.
- Every price/spec/statistic verified from retailer/manufacturer. No invented numbers, no unverified stats, no invented testing.
- Play Voice **exactly 2** (start + end). FAQ schema must match visible FAQ.
- Title 50-60 chars, meta 150-160 chars, one H1 with exact keyword, no visible post date.
- No Amazon tag/links until the user adds them. Buttons say **"Check current price →"**.

## How to use

1. Copy `single-post-template.html` to `[keyword-slug].html`.
2. Fill every `[bracket]`, delete sections your type does not use.
3. Add the article to its category page, `site-data.js` count, `sitemap.xml`, homepage, RSS feed, and the assistant knowledge base (`assets/assistant-data.js`).
4. Keep `content-writing-prompt.md` rules (in `~/workspace/toilet-buy-guide/`) as the source of truth — this folder is the design kit, the prompt file is the writing rulebook.

## Where the live code lives

The live site uses `assets/style.css` (the full stylesheet). This folder is a
portable copy of the single-post part only — if you change the design, change
`assets/style.css` first, then re-extract into `single-post.css`.
