# Keyword research and mapping

**No search volume or difficulty is given.** None of it can be verified from here. Pull volume and difficulty from Google Keyword Planner, Search Console (Queries report, once live), Ahrefs or Semrush before prioritising. Columns "opportunity" are qualitative judgements.

Positioning: coupon, deals and cashback, worldwide, by country. Brand and store names are trademarks of their owners; use them descriptively ("Amazon coupons") and never imply endorsement.

## 1. Head terms by page type

| Primary keyword | Intent | Target page | Content type | Opportunity |
|---|---|---|---|---|
| coupon codes | Commercial | `/{region}/coupons` | Listing, fresh daily | High if the page shows real, tested codes |
| promo codes | Commercial | `/{region}/coupons` | Same page (secondary keyword) | Medium (cannibalisation risk with coupon codes, keep on one page) |
| deals today / best deals | Commercial | `/{region}/deals` | Listing | Medium |
| cashback offers | Commercial | `/{region}/cashback` | Listing (when cashback enabled) | Medium, competitive |
| online stores list / shop by brand | Navigational | `/{region}/stores` | Directory | Medium |
| shopping categories coupons | Informational/commercial | `/{region}/categories`, `/{region}/category/{slug}` | Hub | Medium |

## 2. Store pattern (largest long-tail)

| Primary keyword pattern | Intent | Target | Notes |
|---|---|---|---|
| `{store} coupon code` | Transactional | `/{region}/store/{slug}` | One page per store per its region only |
| `{store} promo code {month year}` | Transactional | same | Month in description, not necessarily title (60 char limit) |
| `{store} discount code first order` | Transactional | same, H2 section | Only if a real offer exists |
| `{store} cashback` | Commercial | same, cashback block | Only when cashback enabled |
| `is {store} legit` / `{store} review` | Informational | Future guide | Needs real first-hand experience; no invented reviews |
| `{store} sale dates` / `{store} black friday` | Informational | Seasonal guide | See calendar content below |
| `{store} coupon not working` | Informational | Help article linking to store | High frustration intent |

## 3. Country clusters

| Region | Example head terms (adapt spelling and currency) | Example stores in the existing country data |
|---|---|---|
| India | coupon codes India, Amazon India coupons, festive sale offers | MakeMyTrip, JioMart, Tata CLiQ |
| US | coupon codes, promo codes, Black Friday deals | Amazon US, Walmart, Target |
| UK | voucher codes, discount codes, Black Friday deals UK | Amazon UK, ASOS, Currys |
| UAE | coupon codes UAE, promo code Noon, discount code Namshi | Amazon UAE, Noon, Namshi |
| Canada | coupon codes Canada, Boxing Day deals | see store list |
| Australia | discount codes Australia, Click Frenzy | see store list |
| Singapore | promo codes Singapore, 11.11 sale | Grab, Lazada |
| Germany/EU | Gutscheincodes (needs German content decision), Rabattcode | Amazon Germany, OTTO, MediaMarkt |

Recommendation: use local vocabulary in titles ("voucher codes" for UK, "Gutscheine" only if German pages are built). Currently all copy is English for all regions, so German searchers will not match.

## 4. Informational cluster (feeds the topical authority plan)

| Keyword | Intent | Target URL (suggested) | Type |
|---|---|---|---|
| how to use a coupon code | Informational | `/{region}/guides/how-to-use-coupon-codes` | Guide with steps |
| why coupon codes do not work | Informational | `/{region}/guides/why-coupon-codes-fail` | Troubleshooting |
| how does cashback work | Informational | `/{region}/guides/how-cashback-works` | Explainer |
| coupons vs cashback vs deals | Informational | `/{region}/guides/coupons-vs-cashback-vs-deals` | Comparison |
| best time to buy {category} | Informational | `/{region}/guides/best-time-to-buy-{category}` | Calendar |
| {sale event} dates {year} | Informational | `/{region}/sales/{event}-{year}` | Calendar, refreshed yearly |
| are coupon sites safe | Informational | `/{region}/guides/are-coupon-sites-safe` | Trust content |
| how we verify coupons | Informational/navigational | `/{region}/how-we-verify` | E-E-A-T page |

## 5. Navigational and brand

| Keyword | Target |
|---|---|
| couponkodee, couponkodee coupons | Homepage (needs Organization schema and consistent name; branch adds it) |
| couponkodee login / sign up | Login and signup (noindex is fine) |

## 6. Mapping rules

1. One primary keyword per URL; do not target "coupon codes" and "promo codes" on separate pages.
2. Store pages target only their own regions; other regions link to the sibling (`getRegionalSiblings` exists in `lib/store-insights.ts`).
3. Guides live at `/{region}/guides/...` with hreflang only where a real localised version exists; otherwise one global guide with `x-default`.
4. Re-check intent in the live SERP before writing: if results are all aggregator listings, build a listing; if they are articles, write an article.
5. Track in Search Console (query to page mapping) and update this sheet quarterly. **Needs Search Console.**
