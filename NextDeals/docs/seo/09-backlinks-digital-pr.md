# Backlinks and digital PR

## What cannot be audited from here

The current link profile (referring domains, anchor distribution, lost and broken links, toxic-looking patterns, competitor link gaps) **requires Ahrefs, Semrush, Majestic or the Google Search Console Links report.** None was available. No number is given here.

First tasks once access exists:
1. Export referring domains and top linked pages; check that links point to canonical (apex, https) URLs. Because live canonicals point to localhost today, expect links to be split across variants.
2. Check lost and 404 backlinks; add 301s for URLs that earned links.
3. Review anchors for over-optimised "coupon code" patterns.
4. Find brand mentions without links (Google Alerts, Ahrefs Content Explorer, Semrush Brand Monitoring).
5. Compare against 5 competitors (see `10-competitor-analysis.md`) using link intersect.

## Principles

White-hat only. **Never** buy links, use PBNs, automated link schemes, comment spam or reciprocal link exchanges. Affiliate and sponsored links on partner pages must be marked as such. Disclose commercial relationships.

## Strategy

| Tactic | How | Why it can earn links | Effort |
|---|---|---|---|
| Original data studies | Publish annual or quarterly datasets from real data: average discount by category and country, coupon failure rates from own testing, price history around sale events (the CMS has a `PriceHistory` collection), cashback rates compared | Journalists and bloggers cite data, not coupons | L, needs real data and method note |
| Country sale calendars | Maintained, accurate calendars (Black Friday, Diwali, Boxing Day, 11.11, Click Frenzy) | Evergreen reference pages get cited and refreshed yearly | M |
| Expert commentary | Respond to journalist queries (Qwoted, Featured, HARO successors) on saving money, scams, cashback pitfalls; requires a named, real spokesperson | Mentions and links from publications | M, ongoing |
| Consumer-protection angle | Guide on spotting fake coupon sites; share with consumer-advice sites and local consumer bodies | Trust links from consumer resources | M |
| Resource and "tools" pages | Printable sale-date calendar, savings calculator (needs build) | Linkable asset | M to L |
| Partnership and merchant mentions | Ask partner merchants and affiliate networks whether they list publishers on a public page; only where a genuine relationship exists | Direct relevant links | S |
| Directories | Legitimate business and startup directories, and country listings of coupon and cashback sites (check they are editorial, not paid-link farms) | Baseline citations and entity consistency | S |
| Podcasts and interviews | Personal finance and e-commerce podcasts in each region | Links and brand mentions | M |
| Student and community discounts roundups | If CouponKodee offers them, publish a verified list for universities and communities | Links from .edu or community pages | M |
| Digital PR by country | Localise the data story: one national angle per region (for example "UK shoppers' average Black Friday discount") | Region-specific links support hreflang pages | L |

## Prerequisites before outreach

1. Fix canonical, sitemap and trust pages (`how-we-verify`, About with real people, correct contact details). Outreach to journalists lands on an About page, so it must be credible.
2. Remove unverifiable claims (see `11-conversion-and-eeat.md`).
3. Decide the spokesperson and the legal footprint (company name, registered address).

## Measurement

Referring domains by month, links to data studies, branded search (GSC), and referral traffic (GA4). **Needs a backlink tool, GSC and GA4.** Do not set link-count targets without baseline data.
