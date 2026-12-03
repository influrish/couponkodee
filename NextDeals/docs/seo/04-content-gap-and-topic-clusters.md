# Content gap analysis and topic clusters

## What exists today (Verified)

- Money pages: home, stores, coupons, deals, categories, 7 category pages (fashion, electronics, food, travel, beauty, home, grocery), 72 store pages, cashback (switched off at present).
- Support pages: FAQs, Help Center, About, Contact, Privacy, Terms, Affiliate Disclosure.
- Store pages contain a short "How to use {store} coupons" block and store FAQs (generated from offer data).
- No guides, no seasonal calendars, no blog, no author pages, no "how we verify" page. No blog or posts collection exists in `src/collections` (collections: CashbackOffers, Categories, ContactMessages, CouponOffers, Media, NewsletterSubscribers, Pages, PriceHistory, Products, Stores, Users). The `Pages` collection renders at `/p/[slug]` and can host long-form guides; a dedicated Guides collection with author and last-reviewed fields is cleaner (follow the `add-module` skill).

## Gap summary

| Gap | Impact | Evidence |
|---|---|---|
| No informational content to capture "how to" and "why not working" queries | Misses top-of-funnel and AI answer citations | No such URLs in sitemap |
| No seasonal sale calendars per country | Misses recurring high-intent traffic | None in sitemap |
| No methodology page | Weak E-E-A-T for "verified" claims | None in sitemap |
| Category depth: 7 categories, no subcategories | Limited long-tail | Category list |
| Store pages thin when a store has 1 to 2 offers | Thin-content risk | `/in/store/amazon` has 2 offers |

## Cluster architecture

```
Home (/{region})
 ├─ Coupons hub (/{region}/coupons)
 │   ├─ Store pages (/{region}/store/{slug})
 │   └─ Guides: how to use codes, why codes fail, stacking codes
 ├─ Deals hub (/{region}/deals)
 │   ├─ Category pages (/{region}/category/{slug})
 │   └─ Sale calendar pages (/{region}/sales/{event}-{year})
 ├─ Cashback hub (/{region}/cashback)  [when enabled]
 │   └─ Guides: how cashback works, coupons vs cashback, cashback tracking problems
 └─ Trust hub (/{region}/about, /how-we-verify, /affiliate-disclosure, /editorial-policy)
```

## Planned content (each row is a brief)

| # | Target keyword | Intent | Title | Suggested URL | H1 | Outline | Internal links to | CTA |
|---|---|---|---|---|---|---|---|---|
| 1 | how to use a coupon code | Info | How to use a coupon code at checkout (step by step) | `/guides/how-to-use-coupon-codes` | How to use a coupon code | What a code is; find the box; copy and apply; stacking rules; troubleshooting; FAQ | `/coupons`, 3 popular stores | Browse verified codes |
| 2 | why coupon codes do not work | Info | Why a coupon code is not working: 9 common causes | `/guides/why-coupon-codes-fail` | Why your coupon code is not working | Expired; minimum spend; excluded items; one use; region; case sensitivity; cashback tracking conflict; what to do; report a bad code | `/help`, `/contact`, `/coupons` | Report a code / see codes tested today |
| 3 | how does cashback work | Info | How cashback works and what to watch for | `/guides/how-cashback-works` | How cashback works | Affiliate commission explained; tracking; pending vs confirmed; why a purchase may not track; payout; fees | `/cashback`, `/affiliate-disclosure` | See cashback stores |
| 4 | coupons vs cashback | Compare | Coupons vs cashback vs deals: which saves more? | `/guides/coupons-vs-cashback-vs-deals` | Coupons vs cashback vs deals | Table; when to use each; can you combine (state each program's rules, do not guess); examples with arithmetic | `/coupons`, `/deals`, `/cashback` | Compare offers |
| 5 | {sale event} dates | Info | Black Friday {year} dates and deals in {country} | `/sales/black-friday-{year}` | Black Friday {year} in {country} | Dates from official sources; stores that take part; past patterns **only if our own data supports it**; how to prepare | Store pages, `/deals` | Get deal alerts (newsletter) |
| 6 | Diwali / Big Billion Days / Prime Day / Singles Day / Boxing Day / Click Frenzy / 11.11 | Info | Per-country calendars | `/sales/{event}-{year}` | Event name + year | Same pattern | Store pages | Newsletter |
| 7 | best time to buy {category} | Info | Best time to buy {laptops, phones, flights} | `/guides/best-time-to-buy-{category}` | Best time to buy {category} | Seasonal pattern with cited sources; coupon opportunities; links to category | `/category/{slug}` | Browse category |
| 8 | {category} buying guide | Info/commercial | How to save on {category} | `/category/{slug}` (extend existing page) | existing H1 | Add intro, selection tips, top stores, FAQ | Store pages | Browse stores |
| 9 | are coupon sites safe | Info | Are coupon sites safe? What to check | `/guides/are-coupon-sites-safe` | Are coupon sites safe? | Scam signs; permissions; how affiliate links work; our policy | `/how-we-verify`, `/affiliate-disclosure` | See how we verify |
| 10 | how we verify coupons | Trust | How CouponKodee tests coupon codes | `/how-we-verify` | How we test and verify coupons | Real process only: who checks, how often, what "Verified" means, what happens when a code fails | `/coupons`, `/about` | Report a code |
| 11 | {store} coupon not working | Info | {Store} coupon not working? Try this | `/store/{slug}` FAQ section | existing | Store-specific rules from the merchant's own terms | Store page | Show code |
| 12 | {store} first order discount | Transactional | Section on store page | `/store/{slug}` | existing | Only when a real offer exists | n/a | Show code |

Rules: every figure needs a source or our own dataset with its collection method stated; do not publish "verified" labels for items not tested; avoid AI-written filler (see `05-geo-ai-visibility.md`).

## Store page upgrade (highest leverage, existing templates)

Add to each store page, from real data only: terms of the offers (min spend, exclusions, expiry), "last tested" date per code, shipping and returns summary from the merchant's public pages with link, similar stores (exists), regional siblings (exists), a short "about {store}" in plain language. Pages with 0 live offers should show alternatives or be `noindex` until they have offers. **Needs a data decision** from the owner.

## Topical authority roadmap

| Phase | Weeks | Deliverables |
|---|---|---|
| 1 | 1 to 4 | Fix canonical and sitemap, shorten titles, publish `/how-we-verify`, publish guides 1 to 4 (global versions) |
| 2 | 5 to 8 | Sale calendars for the two or three biggest regions (decide from GSC data), category intros for 7 categories, store-page upgrades for the top 20 stores |
| 3 | 9 to 12 | Calendars for remaining regions, guides 7 to 9, original data study (see `09-backlinks-digital-pr.md`) |
| Ongoing | quarterly | Refresh calendars each year, prune stores with no live offers, review GSC queries and add pages for queries ranking on positions 8 to 20 |
