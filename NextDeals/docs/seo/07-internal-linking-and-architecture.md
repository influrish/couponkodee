# Internal linking and site architecture

## Existing links (Verified from rendered local HTML, `/in` region, counts of `<a>` to internal paths)

| Page | Store links | Category links | Hubs (stores, deals, coupons, categories) | Other |
|---|---|---|---|---|
| `/in` (home) | 57 | 7 | 4 each | legal, FAQ, contact, login, signup |
| `/in/store/amazon` | 5 (similar and sibling stores) | 1 | 2 to 4 each | 2 `/out?...` affiliate links |
| `/in/coupons` | 8 | **0** | 2 to 3 each | about link present |
| `/in/stores` | 144 (each store linked twice) | 0 | 2 to 5 each | about link present |

Header and footer defaults (`lib/cms-types.ts`, editable in the CMS): Home, Stores, Categories, Coupons, Deals, Cashback (when enabled). Footer: About, Contact, FAQs, Affiliate Disclosure, Privacy, Terms, "Help & Support" (points to `/faqs`, not `/help`), plus a Telegram and a WhatsApp link that point to generic `https://t.me` and `https://whatsapp.com` (placeholders, **Verified** in `lib/cms-types.ts`).

**Findings**
1. Store pages link to their category only once (1 category link on `/in/store/amazon`, Verified). Keep that link, make its anchor descriptive, and add the contextual links in the table below.
2. `/help` is not linked from the footer (footer "Help & Support" goes to `/faqs`). `/help` is only in the sitemap.
3. No guides exist, so no contextual links exist.
4. Footer social placeholders (`t.me`, `whatsapp.com`) are generic root domains. Replace with real profile URLs or remove.
5. **Verified:** the rendered home page and store page contain 0 plain `<a href>` links to other regions (`/us`, `/uk`, `/global`...). Region switching is done by the selector (client side), so crawlers can reach other regions only through the sitemap and hreflang tags. Add plain links, for example in the footer.

## Target architecture

```
/{region}                      Home
 ├ /{region}/coupons           Hub: all codes
 │   └ /{region}/store/{slug}  Store pages (only for stores that serve the region)
 ├ /{region}/deals             Hub: all deals
 ├ /{region}/categories        Hub of categories
 │   └ /{region}/category/{slug}  Category pages (intro, top stores, deals)
 ├ /{region}/cashback          Hub (when enabled)
 ├ /{region}/sales/{event}-{year}  Seasonal calendars
 ├ /{region}/guides/{slug}     Guides
 └ /{region}/about, /how-we-verify, /affiliate-disclosure, /contact, /help
```

Rules: every store page links up to its category, to the regional coupons hub and to 2 related stores; every category page links to its top 8 stores and the matching guide; every guide links to the hub it supports and 3 store pages; no page is more than 3 clicks from home.

## Link recommendations

Format: Source URL, Destination URL, Suggested anchor text, Reason, Priority. `{r}` is the region slug.

| # | Source URL | Destination URL | Suggested anchor | Reason | Priority |
|---|---|---|---|---|---|
| 1 | `/{r}/store/{slug}` | `/{r}/category/{store category}` | "More {category} coupons" | Only one category link exists today; make it descriptive and repeat in the offers section | P1 |
| 2 | `/{r}/store/{slug}` | `/{r}/coupons` | "All coupon codes in {country}" | Reinforces hub | P2 |
| 3 | `/{r}/store/{slug}` | `/{r}/guides/how-to-use-coupon-codes` | "How to use a coupon code" | Contextual guide link in the "How to use" block | P1 |
| 4 | `/{r}/store/{slug}` | `/{r}/guides/why-coupon-codes-fail` | "Code not working?" | Intent match for frustrated users | P1 |
| 5 | `/{r}/store/{slug}` | `/{r}/how-we-verify` | "How we verify offers" | Support the "Verified" label | P1 |
| 6 | `/{r}/category/{slug}` | `/{r}/store/{top store}` (8 links) | "{Store} coupons" | Category passes relevance to stores | P1 |
| 7 | `/{r}/category/{slug}` | `/{r}/guides/best-time-to-buy-{category}` | "Best time to buy {category}" | Cluster link | P2 |
| 8 | `/{r}` | `/{r}/how-we-verify` | "How we verify coupons" | Trust link on home | P1 |
| 9 | `/{r}` | `/{r}/sales/{current event}` | "{Event} {year} deals" | Seasonal boost | P2 |
| 10 | `/{r}` | `/{r}/guides` (guides index) | "Savings guides" | Surface guides | P2 |
| 11 | `/{r}/coupons` | `/{r}/guides/how-to-use-coupon-codes` | "how coupon codes work" | Replace the static "How it works" block with real link | P1 |
| 12 | `/{r}/coupons` | `/{r}/category/{slug}` | "{Category} coupons" (7 links) | Filter pages crawlable | P2 |
| 13 | `/{r}/deals` | `/{r}/sales/{event}` | "{Event} deals" | Seasonal | P2 |
| 14 | `/{r}/deals` | `/{r}/category/{slug}` | "{Category} deals" | Crawl paths | P2 |
| 15 | `/{r}/stores` | `/{r}/category/{slug}` | "Browse by category" | Directory to category | P2 |
| 16 | `/{r}/guides/how-cashback-works` | `/{r}/cashback` | "cashback offers" | Cluster to hub | P2 |
| 17 | `/{r}/guides/how-cashback-works` | `/affiliate-disclosure` | "how we earn" | Transparency | P1 |
| 18 | `/{r}/guides/coupons-vs-cashback-vs-deals` | `/{r}/coupons`, `/{r}/deals`, `/{r}/cashback` | "coupon codes", "deals", "cashback" | Compare page links to all hubs | P2 |
| 19 | `/{r}/guides/why-coupon-codes-fail` | `/{r}/contact` | "report a code" | Conversion and quality loop | P1 |
| 20 | `/{r}/guides/why-coupon-codes-fail` | `/{r}/help` | "Help Center" | Connect help | P2 |
| 21 | Footer (all pages) | `/{r}/help` | "Help Center" | Today footer "Help & Support" goes to `/faqs` | P2 |
| 22 | Footer | `/{r}/how-we-verify` | "How we verify" | Site-wide trust link | P1 |
| 23 | Footer | `/{r}/guides` | "Guides" | Site-wide cluster entry | P2 |
| 24 | Footer (new "Countries" column) | `/global`, `/us`, `/uk`, `/ae`, `/ca`, `/au`, `/sg`, `/de`, `/in` | Country names | Plain crawlable links to every region (0 exist today), hreflang reinforcement | P1 |
| 25 | `/{r}/store/{slug}` | `/{other region}/store/{sibling}` | "{Store} in {country}" | Already partly implemented via regional siblings; keep as plain links | P2 |
| 26 | `/{r}/about` | `/{r}/how-we-verify`, `/{r}/affiliate-disclosure`, `/{r}/contact` | "how we verify", "how we earn", "contact us" | E-E-A-T cluster | P2 |
| 27 | `/{r}/faqs` | relevant guides | question-specific text | FAQ answers should link to the long answer | P2 |
| 28 | Blog and guide index | `/{r}/sales/{event}` | event names | Calendar discoverability | P3 |
| 29 | Stores with 0 live offers | `/{r}/category/{slug}` | "Similar stores with offers" | Avoid dead-end pages | P2 |

## Anchor text rules

Use descriptive anchors ("Amazon coupon codes"), vary naturally, avoid repeating the exact head keyword on every link, never use "click here". Keep links to affiliate destinations marked `rel="sponsored"`.

## Checks after build

1. Crawl the deployed site (Screaming Frog or Sitebulb) and confirm no orphan store pages and a max depth of 3. **Needs a crawler.**
2. GSC Links report, internal links: top linked pages should be hubs, not legal pages. Today legal pages receive links from every page; this is normal but should not outrank hubs. **Needs Search Console.**
