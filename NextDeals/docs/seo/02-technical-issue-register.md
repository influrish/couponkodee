# Technical SEO issue register

Status key: **V** Verified, **R** Recommendation. "Fixed in branch" means code exists on `feat/premium-redesign-seo` and passes tests locally, but is not deployed and not verified on the live site.

| ID | Pri | V/R | Issue | Evidence | Status | Fix | Validate |
|---|---|---|---|---|---|---|---|
| T1 | P0 | V | Live canonical points to `http://localhost:3000/...` | `curl -s https://couponkodee.com/in \| grep canonical` | Fixed in branch (`lib/site-url.ts`) | Deploy; set `NEXT_PUBLIC_SITE_URL` at build | Curl canonical; GSC URL Inspection |
| T2 | P0 | V | Live hreflang alternates point to localhost | `curl -s https://couponkodee.com/in/store/amazon \| grep hrefLang` | Fixed in branch | Same as T1 | Curl; GSC International targeting is retired, use hreflang validator |
| T3 | P0 | V | Live `/sitemap.xml` returns 404 | `curl -I https://couponkodee.com/sitemap.xml` returns 404 | Fixed in branch (`app/sitemap.ts`) | Deploy and submit | GSC Sitemaps |
| T4 | P0 | V | Live robots.txt has no rules | Non-comment lines: none | Fixed in branch (`app/robots.ts`) | Deploy; confirm merge with Cloudflare block | `curl robots.txt` |
| T5 | P1 | V | `http://` serves 200, no redirect; no HSTS header; `www` serves 200 | `curl -w '%{http_code}' http://couponkodee.com/in` returns 200; `curl -I https://couponkodee.com/in` has no `strict-transport-security` | Open | Cloudflare: Always Use HTTPS, www to apex 301, HSTS | `curl -I` each variant |
| T6 | P1 | V | Store listed under all 9 regions | Local sitemap 729 URLs = 9 x 81; `/in/store/amazon-uk` present | Open | Filter sitemap with `getStoreCountries(slug)`; decide canonical for out-of-region store URLs | Sitemap URL count; GSC Pages report |
| T7 | P1 | V | Store titles too long | `/in/store/amazon` title is 72 chars | Open | Shorten template | Inventory script |
| T7b | P1 | V | Category titles over 60 chars in 3 regions (introduced by the branch's own category title change; not covered by unit tests) | `/au/category/fashion` 61, `/sg/category/fashion` 61, `/de/category/fashion` 64 (see `01-url-inventory.csv`) | Open | Use `{Category} Coupons {where}` or shorten category names; add category titles to `tests/unit/seo-meta.spec.ts` | Inventory script |
| T8 | P1 | V | Category descriptions not region-aware | `/us/category/fashion` description names Myntra, Ajio, Tata Cliq | Open | Region-aware copy in `lib/text.ts` | Unique per region |
| T9 | P2 | V | Live pages lack Open Graph and Twitter tags | Live head grep shows none | Fixed in branch | Deploy | Facebook sharing debugger, LinkedIn Post Inspector |
| T10 | P2 | V | Homepage has no JSON-LD live | Live `/in` has no `application/ld+json` | Fixed in branch (Organization, WebSite) | Deploy | Rich Results Test, Schema validator |
| T11 | P2 | V | FAQPage markup on store pages | Local `/in/store/amazon` has 1 FAQPage | Open | Google limits FAQ rich results to well-known government and health sites ([Google FAQPage doc](https://developers.google.com/search/docs/appearance/structured-data/faqpage), [2023 announcement](https://developers.google.com/search/blog/2023/08/howto-faq-changes)). Keep the visible FAQ for users and AI answers; markup is harmless but will not earn a rich result. Recent trade press reports further removal in 2026; re-check Google docs before relying on it. | n/a |
| T12 | P2 | V | Affiliate links use only `rel="noopener noreferrer"` | 23 `rel` attributes in `components/` and `app/(frontend)`, all the same | Open | Add `sponsored` (Google: [qualify outbound links](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links)). `/out` is also disallowed in robots, which keeps crawlers off the redirect. | Grep rendered HTML |
| T13 | P2 | V | 21 of 23 `<img>` are raw tags; `next/image` used in 2 files (`featured-deals`, `trending-products`) | grep of `components/` and `app/(frontend)` | Open | Use `next/image` for banners and logos where dimensions are known; set `fetchpriority="high"` on the hero banner only; `loading="lazy"` elsewhere. Only 2 `loading=` attributes exist in `components/`. | Lighthouse LCP, CLS on deployed URL |
| T14 | P3 | V | All 23 `<img>` tags have an `alt` attribute | Multi-line scan of `app/(frontend)` and `components/*.tsx` found 0 missing, 0 empty | OK | Review text quality for logos ("Amazon logo" vs bare store name) | Manual |
| T15 | P2 | V | `/` and unprefixed URLs redirect with 307 to a region | `curl -I https://couponkodee.com/` returns 307 to `/in` | Acceptable | 307 is correct for a geo/cookie-based redirect. Keep `x-default` pointing at `/global`. Verified: the rendered home and store pages contain no plain links to other regions, so add a footer "Countries" list of plain `<a>` links. | Crawl with Screaming Frog from a US IP |
| T16 | P2 | V | Trailing slash 308 to clean URL | `/in/coupons/` returns 308 to `/in/coupons` | OK | None | n/a |
| T17 | P2 | V | `noindex` set on login, signup, unknown-URL page | Rendered `meta robots` | OK | Also exclude from sitemap (already) | n/a |
| T18 | P2 | V | Unknown store slug: live redirects to `/stores?q=...` (soft-404 pattern); branch returns 404 unless the slug matches a store name | Live `curl -w` shows 307; local returns 404 | Fixed in branch | Deploy | `curl -I /in/store/zzz-nope` returns 404 |
| T19 | P2 | V | `/cashback` returns 404 while cashback is off | Local 404 | Intentional; excluded from sitemap | Re-include when enabled | Sitemap check after toggle |
| T20 | P3 | V | GA4 loads with `strategy="afterInteractive"` | `app/(frontend)/layout.tsx:78` | OK | Add consent handling for EU regions (GDPR) and India (DPDP) before enabling personalised tracking; owner/legal decision | Consent banner test |
| T21 | P3 | R | Core Web Vitals not measured | Needs Lighthouse on the deployed URL and CrUX/GSC field data | Unknown | Run PageSpeed Insights on `/in`, `/in/coupons`, `/in/store/amazon` after deploy | PSI report |
| T22 | P3 | R | No `llms.txt` | Live 404 | Optional | See `06-ai-crawler-policy.md` | n/a |
| T23 | P3 | V | Store content uses singular/plural and article errors | "a Amazon coupon", "1 verified Amazon UK offers" | Open | Fix helpers in `lib/store-insights.ts` and the store page | Visual check |

## Pagination and parameters

- Listing pages (`/coupons`, `/deals`) use a "Load more" button (seen on `/in/coupons`), so items beyond the first batch have no crawlable URL. Recommendation: make sure every store is reachable through `/store/{slug}` links in the HTML (they are linked from `/stores`), and avoid indexable parameter URLs. Query URLs such as `/stores?q=...` should carry `noindex` or a canonical to `/stores`. **Not verified:** whether `/stores?q=x` currently canonicalises.

## Redirect and hostname matrix (live, Verified)

| Request | Result |
|---|---|
| `https://couponkodee.com/` | 307 to `/in` |
| `http://couponkodee.com/in` | 200 (no redirect) |
| `https://www.couponkodee.com/in` | 200 |
| `https://couponkodee.com/in/coupons/` | 308 to `/in/coupons` |
| `https://couponkodee.com/in/store/zzz-nope` | 307 to `/stores?q=zzz%20nope` |
| `https://couponkodee.com/llms.txt` | 404 |
