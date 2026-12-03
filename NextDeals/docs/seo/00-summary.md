# CouponKodee SEO, GEO and AI visibility audit: summary

Date: 27 Nov 2026. Branch: `feat/premium-redesign-seo`. Positioning: coupon, deals and cashback site, worldwide (India, US, UK, UAE, Canada, Australia, Singapore, Germany/EU, plus a Global region).

Labels used in every file: **Verified** (checked by command or code, evidence given) and **Recommendation** (judgement, not yet implemented). Nothing here is marked fixed unless it is both implemented and verified.

## Scope and crawl coverage

| Area | Coverage |
|---|---|
| Local site (new code, dev server on port 3100) | 162 URL variants fetched: 18 page patterns x 9 regions. Title, description, status, noindex checked. Result: 153 return 200, 9 return 404 (all `/cashback`, expected while cashback is off). An initial parallel pass showed timeouts and a few errors that disappeared on serial re-fetch, so they were crawl artefacts, not site faults. See `01-url-inventory.csv`. |
| Local sitemap | 729 URLs, i.e. 9 regions x 81 paths (9 static + 72 stores). Not every store, category or CMS page was fetched individually. |
| Live site `couponkodee.com` (old code) | About 20 individual requests: hosts, redirects, robots, sitemap, llms.txt, head tags on `/in` and `/in/store/amazon`. |
| Competitors | Web search results only (no crawl of competitor sites). |

**Not possible from here (needs tools or accounts):** Google Search Console (indexing, queries, CTR, Core Web Vitals field data), GA4, backlink data (Ahrefs, Semrush, GSC Links), search volumes and keyword difficulty, competitor traffic, rich result validation on the deployed site, Lighthouse CI on the deployed site. No such number appears in these documents.

## Headline verified findings

1. **Live canonical and hreflang point to localhost.** `curl https://couponkodee.com/in` returns `<link rel="canonical" href="http://localhost:3000/in"/>`; `/in/store/amazon` returns the same pattern plus hreflang to `http://localhost:3000/...`. Search engines are told every page lives on localhost. Cause: `NEXT_PUBLIC_SITE_URL` was not set at build time. Fixed in the branch (`lib/site-url.ts` falls back to `https://couponkodee.com`), **not deployed, not verified live**.
2. **Live `/sitemap.xml` returns 404** and **live robots.txt has comments only** (Cloudflare content-signal text), no `User-agent`, `Disallow` or `Sitemap` lines. Branch adds `app/sitemap.ts` and `app/robots.ts`. Verified locally, not live.
3. **Live pages have no Open Graph tags**, and the homepage has no JSON-LD. Store pages have two JSON-LD blocks (FAQPage, BreadcrumbList). Branch adds Organization, WebSite and social tags.
4. **Every store is listed under every region** in the sitemap (for example `/in/store/amazon-uk`). 72 stores x 9 regions = 648 store URLs, most of them in regions the store does not serve. Recommendation: filter by `getStoreCountries()`.
5. **Store page titles are too long** (73 characters for Amazon with the month, 9 store URLs; `01-url-inventory.csv`). Three fashion category titles also exceed 60 characters (AU 61, SG 61, DE 64); this came from the branch's own category title change and has no test yet.
6. **Copy bugs:** "a Amazon coupon", "1 verified Amazon UK offers", footer "coupons, deals and deals portal".
7. **Claims that need substantiation:** "Join 2.5M+ smart shoppers" (signup), "500+ stores" (footer, hero) versus 72 store pages and "View all 31 stores" for India, "100% Verified", "₹500+ Cr Saved".
8. **Hosts and protocol:** `http://couponkodee.com/in` returns 200 over plain http (no redirect to https) and `https://couponkodee.com/in` has no `Strict-Transport-Security` header. `https://www.couponkodee.com/in` also returns 200 (no www to apex redirect). Four URL variants serve the same page.

## Prioritised action plan

Effort: S under half a day, M 1 to 3 days, L over 3 days.

| # | Pri | Issue | Affected URL | Evidence | Why it matters | Fix | Effort | Validate |
|---|---|---|---|---|---|---|---|---|
| 1 | P0 | Canonical and hreflang point to localhost | All live pages | `curl -s https://couponkodee.com/in \| grep canonical` | Pages can be treated as non-canonical or ignored | Deploy branch; also set `NEXT_PUBLIC_SITE_URL=https://couponkodee.com` as a build variable | S | Curl canonical after deploy; GSC URL Inspection shows Google-selected canonical |
| 2 | P0 | No sitemap | `/sitemap.xml` | Live 404 | Slower discovery of 700+ URLs | Deploy `app/sitemap.ts`; submit in GSC and Bing Webmaster | S | `curl -I` returns 200; GSC Sitemaps shows "Success" and discovered count |
| 3 | P0 | robots.txt has no rules or sitemap line | `/robots.txt` | Live non-comment lines: none | Admin, API and `/out` are crawlable; no sitemap hint | Deploy `app/robots.ts`; confirm Cloudflare managed block and ours both appear | S | `curl https://couponkodee.com/robots.txt`; GSC robots report |
| 4 | P1 | Stores listed in all regions | Sitemap `/{region}/store/*` | Sitemap math 9 x 81 | Duplicate and irrelevant regional pages dilute crawl and relevance | Use `getStoreCountries(slug)` in sitemap; consider 301 or canonical to the primary region | M | Sitemap count drops; GSC "Duplicate, Google chose different canonical" shrinks |
| 5 | P1 | Long store titles | `/{region}/store/*` | 72 chars | Truncated in results | Template: `{Store} Coupons & Promo Codes {Month Year}` under 60 chars; move "Up to X% off" to description | S | Re-run `01-url-inventory.csv` script; length check |
| 6 | P1 | Unverified claims | Signup, footer, hero, country badges | Code and rendered text | Trust, and advertising rules (ASCI, FTC) | Replace with measured numbers or remove | S | Owner sign-off with source |
| 7 | P1 | Category descriptions not regional | `/{region}/category/*` | Fashion description names Myntra/Ajio in every region | Duplicate, wrong country | Region-aware copy as for other pages | M | Unique descriptions per region |
| 8 | P1 | http and www both serve 200; no HSTS | `http://couponkodee.com/in`, `https://www.couponkodee.com/in` | `curl -s -o /dev/null -w '%{http_code}' http://couponkodee.com/in` returns 200; no HSTS header | Duplicate hosts, insecure access | Cloudflare: Always Use HTTPS, 301 www to apex, enable HSTS after testing | S | `curl -I` on all four variants shows 301 to `https://couponkodee.com/in`; HSTS header present |
| 9 | P2 | Copy bugs | Store pages, footer | Rendered text | Quality signal | Fix pluralisation and "a/an", "deals and deals" | S | Visual check |
| 10 | P2 | Affiliate links lack `rel="sponsored"` | Offer buttons (`/out?...`) | 23 `rel` attributes, all `noopener noreferrer` | Google asks affiliate links to be qualified | Add `sponsored` (and `nofollow`) | S | Grep rendered HTML |
| 11 | P2 | Missing OfferCatalog/ItemList schema | Store, coupons, deals | Only FAQ + Breadcrumb on stores | Richer understanding | See `08-schema-recommendations.md` | M | Rich Results Test, GSC Enhancements |
| 12 | P2 | Raw `<img>` in 21 of 23 tags | Cards, banners | grep | Weaker LCP and CLS control | Use `next/image` or add width, height, `loading="lazy"`, `fetchpriority` on the LCP banner | M | Lighthouse LCP, CLS |
| 13 | P2 | Thin guide content | Site | Only FAQ and Help pages | No topical depth | Build clusters in `04-content-gap-and-topic-clusters.md` | L | GSC impressions per cluster |
| 14 | P3 | Digital PR and links | Off-site | Needs backlink tool | Authority | See `09-backlinks-digital-pr.md` | L | Referring domains trend in Ahrefs or GSC |
| 15 | P3 | AI crawler policy decision | `robots.txt` | Cloudflare signals present | Owner choice | See `06-ai-crawler-policy.md` | S | Server logs per bot |

## What was already good (Verified)

- One H1 per page, sensible heading levels on store pages (1 h1, 3 h2, 8 h3).
- Regional URLs with hreflang to 8 regions plus `x-default` (rendered locally).
- All 23 `<img>` tags have an `alt` attribute (quality of the text not audited).
- Login and signup are `noindex`; the unknown-URL page is `noindex`; unknown store slugs now return 404.
- Trailing-slash URLs 308 to the clean URL (`/in/coupons/` to `/in/coupons`).
- Fonts self-hosted; GA4 loads with `afterInteractive`.

See the other files in this folder for detail.


## Fixed on branch feat/premium-redesign-seo since this audit was written

Verified locally (unit tests, e2e tests, rendered HTML, production build). Not yet deployed, so the live site still shows the old behaviour until release.

- Store titles are now at most 60 characters (a fitting helper picks the longest wording that fits); category titles too.
- Affiliate anchors that point to /out now carry rel="sponsored noopener noreferrer".
- The footer lists plain links to every country page ("Coupons by country").
- Canonical, hreflang and Open Graph URLs fall back to https://couponkodee.com instead of localhost when NEXT_PUBLIC_SITE_URL is unset. Confirm the production build does not set it to a localhost value.
- Sitemap and robots.txt routes exist (sitemap lists /cashback only while cashback is on).
- Titles and descriptions are unique per country for the home, stores, coupons, deals, cashback and categories pages.

Still open: unsubstantiated claims ("2.5M+ shoppers", "500+ stores", "100% verified"), http/www redirects and HSTS (Cloudflare settings), live Search Console and backlink data.
