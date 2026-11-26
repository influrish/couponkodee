# GEO and AI search visibility

Goal: make CouponKodee understandable, citable and recommendable by AI search (Google AI Overviews and AI Mode, ChatGPT search, Gemini, Perplexity, Microsoft Copilot). **No inclusion in any AI answer can be guaranteed, and no AI-visibility measurement exists yet.** Measuring requires manual prompt sampling or a paid tracker.

## Audit (Verified from rendered pages unless marked)

| Question | Finding |
|---|---|
| Is business identity clear? | Partly. Homepage and About say "coupons, deals and cashback". Organization schema was missing live (added in branch, not deployed). About copy says "shopping rupee", India-centred, while positioning is worldwide. |
| Are services machine-readable? | Store pages have FAQPage and BreadcrumbList. No Offer or ItemList data. Offers are visible as HTML text (server rendered), which is good for crawlers. |
| Direct answers to questions? | Store pages have a "Are there any {store} coupon codes right now? Yes. There is 1 verified coupon code..." answer, a good extractable format. Generic pages have no definitions or guides. |
| Sources and credibility? | No citations anywhere. "Verified" is claimed without a methodology page. |
| Original insight? | None published. The CMS has a `PriceHistory` collection that could support original, first-party data. |
| Author and company info? | No authors. Contact page lists support emails and a Gurugram address that the owner must confirm is accurate. |
| First-hand expertise? | Not demonstrated. Need "how we test" with real process, dated test logs. |

## Strategy

1. **Be the clearest source on a narrow set of facts.** For each store and region: current offers, terms, last tested date, how to redeem. AI systems favour pages that state a fact once, plainly, near a heading.
2. **Extractable answer blocks.** Under each H2 that is a question, give a 40 to 60 word direct answer first, then detail. Existing store FAQ pattern is right; extend it to guides.
3. **Definitions with context.** One short definition per concept (coupon code, promo code, cashback, affiliate commission, stacking) on a glossary page and at the top of each guide.
4. **Dated, sourced facts.** Every sale date or percentage cites the merchant's own page or states "CouponKodee data, collected {method}, {date}".
5. **Original data** (see list below), published with method and downloadable table so others cite it.
6. **Entity consistency.** Same name ("CouponKodee"), same description, same logo, same email, same social profiles across site, schema, Google Business-style listings, LinkedIn, Crunchbase-style directories. Add `sameAs` only for profiles that really exist.
7. **Crawl access.** Allow the search crawlers the owner wants (see `06-ai-crawler-policy.md`). Content must be in server-rendered HTML (it is).
8. **Freshness.** Show "Updated {date}" and keep it true. Do not rewrite dates without changing content.
9. **No keyword stuffing, no AI filler.** Publish fewer, better pages.

## Original data ideas (only if the underlying data is real)

| Idea | Source of data | Output |
|---|---|---|
| "Average discount by category per country" | Offers in CMS (`CouponOffers`, `Products`) | Dated table and chart, method note |
| "How often do coupon codes fail? Our test log" | Own testing | Monthly tested counts and failure reasons |
| "Price history of popular products during sale events" | `PriceHistory` collection | Charts per event and region |
| "Cashback rates compared across stores" | `CashbackOffers` | Table, updated monthly |
| "Sale calendar accuracy: announced vs actual dates" | Own tracking | Annual review |

## Rewrite examples (for guide pages; do not publish unverified numbers)

**Definition block:** "A coupon code is a short string of letters or numbers that you enter at checkout to get a discount. Codes usually have conditions such as a minimum spend, an expiry date or excluded items, which are shown with each code on CouponKodee."

**Answer block for "Why is my coupon code not working?":** "The most common reasons are that the code has expired, your basket is below the minimum spend, the items are excluded, or the code was single-use. Check the terms shown with the code, remove excluded items and try again. If it still fails, tell us on the contact page so we can retest it."

## Measurement plan

- Weekly: run 20 fixed prompts per region ("best coupon site for {store} in {country}", "does {store} have a promo code") in each AI tool; record whether CouponKodee is cited. Manual; no tool needed.
- Server logs or Cloudflare analytics: requests by user agent from the crawlers in `06-ai-crawler-policy.md`.
- GSC: impressions for question queries once guides exist. **Needs Search Console.**
- Paid trackers (Semrush AI toolkit, Ahrefs Brand Radar and similar) are optional.
