# Competitor analysis

**Method and limits.** Based on web search results (27 Nov 2026) and the URLs those results exposed. Competitor pages were **not crawled**, so architecture notes are limited to what the search results show. **No traffic, ranking, backlink or keyword numbers are given**; those need Ahrefs or Semrush (the search results included Ahrefs and Similarweb competitor pages, which are gated). Figures quoted below are the companies' own claims or third-party statements, cited, and not independently verified.

## Competitor set

| Competitor | Region | Model | What search results showed | Source |
|---|---|---|---|---|
| Rakuten | US (global brand) | Cashback plus coupons | Store pages at `rakuten.com/store/{retailer}` show cash back rate and often a code; store pages have an "Explore Top Categories" section and "See All" link; marketing pages under `/mktg/` | [Rakuten store page example](https://www.rakuten.com/store/rebag), [roundup](https://www.apartmenttherapy.com/best-coupon-sites-37344411) |
| RetailMeNot | US | Coupons plus cash back | Organised by store and category; cash-back offers reachable through a category; one third-party listing claims 21,000+ stores (unverified) | [Ahrefs competitor listing](https://ahrefs.com/websites/retailmenot.com/competitors), [roundup](https://www.apartmenttherapy.com/best-coupon-sites-37344411) |
| Groupon | US, UK and others | Deal marketplace (local experiences, travel, goods) plus discount-code pages | Discount code pages at `groupon.co.uk/discount-codes/{brand}`; also listed as a store on Rakuten | [Groupon UK discount code page](https://www.groupon.co.uk/discount-codes/quidco) |
| CashKaro | India | Cashback and coupons | Self-reported 1,500+ sites and 20M+ users (own 2023 figure); runs editorial content at `cashkaro.com/blog/...` including "best coupon apps in India" lists; has `/page/why-cashkaro` and `/about-us` pages | [CashKaro blog](https://cashkaro.com/blog/best-coupon-apps-in-india/169608), [CashKaro about](https://www.cashkaro.com/about-us) |
| GrabOn | India | Coupons | Self-listed 46,000+ active coupons across 3,500+ merchant partners; editorial section at `grabon.in/indulge/shopping-tips/...` ("best coupon websites in India") | [GrabOn guide](https://www.grabon.in/indulge/shopping-tips/best-coupon-websites-in-india/) |
| VoucherCodes | UK | Verified voucher and discount codes | Described by third-party guides as a code site, not a cashback site | [UK guide](https://www.forward2me.com/blog/guide-to-discount-and-voucher-websites-in-the-uk) |
| TopCashback | UK (and others) | Cashback | Explainer content at `topcashback.co.uk/Dyn/what-is-cashback`; store pages at `topcashback.co.uk/{retailer}`; notes that outside codes can break cashback tracking | [TopCashback explainer](https://www.topcashback.co.uk/Dyn/what-is-cashback) |
| Quidco | UK | Cashback and vouchers | Self-reported 10M+ members on its App Store listing; guidance to use codes listed by Quidco or the retailer | [App Store listing](https://apps.apple.com/gb/app/quidco/id436115342) |

Others that appeared: PaisaWapas, CouponDunia, Mydala, CouponzGuru (India); DontPayFull (lists "best coupon sites" by country). Not analysed further.

## Observations (sourced, qualitative)

1. **Store plus category is the common architecture** across Rakuten, RetailMeNot and CashKaro-style sites. CouponKodee already follows it (store pages, 7 categories).
2. **Competitors publish explainers and "best of" guides** (CashKaro blog, GrabOn "indulge" section, TopCashback "what is cashback"). CouponKodee has none (Verified: no guide URLs in the sitemap). This is the clearest content gap.
3. **"Best coupon sites" results are crowded with competitors' own listicles** (CashKaro, GrabOn and third-party lists all appear for the India query). Competing head-on for that phrase is unlikely to be efficient; a trust-and-method angle ("how we test coupons") is more defensible.
4. **Scale claims are common** (thousands of merchants, millions of users). CouponKodee's own 72 store pages are small by comparison, so differentiate by accuracy, country depth and testing transparency, not by volume claims.
5. **Cashback sites explain tracking risks in public** (TopCashback, Quidco). A neutral "coupons versus cashback" guide matches an existing user question.
6. **Country-specific entrants differ**: India (CashKaro, GrabOn, CouponDunia), UK (VoucherCodes, TopCashback, Quidco), US (Rakuten, RetailMeNot, Groupon). CouponKodee's multi-country structure is a possible differentiator only if each country page has real local content and offers.

## Where CouponKodee can differentiate (Recommendations)

- Published verification method and dated test log (`/how-we-verify`).
- Region-accurate pages: fix the cross-region listing problem (T6) so `/uk` only shows UK stores.
- First-party data (`PriceHistory`, offer data) published as studies.
- A clear affiliate disclosure and plain-language terms of every offer.

## To complete with tools (not possible here)

| Comparison | Tool |
|---|---|
| Organic keyword overlap and gaps | Ahrefs Content Gap, Semrush Keyword Gap |
| Backlink profile and link intersect | Ahrefs, Semrush, Majestic |
| Estimated traffic and top pages | Similarweb, Ahrefs, Semrush (estimates, label as such) |
| AI visibility (citations in ChatGPT, Perplexity, AI Overviews) | Manual prompt sampling, or Semrush/Ahrefs AI tools |
| Architecture and schema | Crawl each competitor's public pages with Screaming Frog (respect robots.txt and terms) |
