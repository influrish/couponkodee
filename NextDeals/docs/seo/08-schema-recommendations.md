# Structured data audit and recommendations

Rules: only mark up what is visible on the page; no fabricated ratings, reviews, awards, addresses or prices. Validate with the [Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/) after deploy. Primary references: [Google structured data intro](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data), [general guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [Organization](https://developers.google.com/search/docs/appearance/structured-data/organization), [Breadcrumb](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb), [FAQPage](https://developers.google.com/search/docs/appearance/structured-data/faqpage).

## Current state

| Type | Where | Status | Evidence |
|---|---|---|---|
| FAQPage | Store pages | Present live and locally. Not eligible for a rich result for this site type (Google limits FAQ rich results to well-known government and health sites). Harmless. | Local `/in/store/amazon`: 1 FAQPage, 3 Questions |
| BreadcrumbList | Store pages only | Present, 3 items, absolute URLs. | Same |
| Organization, WebSite | Homepage | Added in branch (not live) | `lib/structured-data.ts` |
| BreadcrumbList | All other pages | **Missing** | 0 JSON-LD on stores, coupons, deals, categories, category, about, faqs, contact, help, privacy, terms |
| WebPage / CollectionPage | Any | Missing (optional) | n/a |
| ItemList / Offer | Any | Missing | n/a |
| Duplicate or conflicting schema | None found | Checked on 2 pages only | n/a |

Notes on the branch's `WebSite` `SearchAction`: Google retired the sitelinks search box feature in late 2024 (verify in current docs), so the SearchAction no longer produces a visible feature; it is harmless and can stay or be removed. The Organization `url` is the apex site; `logo` currently points at an SVG (`/brand-mark.svg`). Check Google's Organization logo requirements (minimum size, crawlable image URL, supported formats) in the linked doc; if the SVG does not meet them, add a square raster logo such as `/logo-512.png` and update the URL. Add `sameAs` only for social profiles that exist (footer currently contains placeholder links, so do not add them yet).

## Corrected examples

### Organization and WebSite (home, per region)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://couponkodee.com/#organization",
      "name": "CouponKodee",
      "url": "https://couponkodee.com",
      "logo": "https://couponkodee.com/logo-512.png",
      "email": "support@couponkodee.com"
    },
    {
      "@type": "WebSite",
      "@id": "https://couponkodee.com/#website",
      "url": "https://couponkodee.com/uk",
      "name": "CouponKodee",
      "inLanguage": "en-GB",
      "publisher": { "@id": "https://couponkodee.com/#organization" }
    }
  ]
}
```
Only include `email`, `address` or `telephone` that the owner confirms are correct and public (contact page lists a support email and a Gurugram address; the address was not verified).

### BreadcrumbList for every page (build once in a helper)

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://couponkodee.com/uk" },
    { "@type": "ListItem", "position": 2, "name": "Coupons", "item": "https://couponkodee.com/uk/coupons" }
  ]
}
```
For category: Home > Categories > {Category}. For store: Home > Stores > {Store} (exists). Use the same names as the visible breadcrumb component (`components/breadcrumb.tsx`).

### CollectionPage with ItemList (coupons, deals, category, store directory)

```json
{
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Coupon Codes & Promo Codes in the UK",
  "url": "https://couponkodee.com/uk/coupons",
  "isPartOf": { "@id": "https://couponkodee.com/#website" },
  "mainEntity": {
    "@type": "ItemList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "url": "https://couponkodee.com/uk/store/amazon-uk", "name": "Amazon UK coupons" }
    ]
  }
}
```
Generic ItemList is not tied to a Google rich result for this content; it is valid and helps machines understand the page. List only items visible on the first load.

### Store page: keep BreadcrumbList; add WebPage; Offer only with real data

Google has no rich result for coupon codes. Marking offers as `Product` + `Offer` is for product pages with price and availability, and would be misleading for coupons. Recommendation: do **not** add Product, AggregateRating or Review. If a deal has a real product with price, currency, availability and a merchant link, `Product` with `offers` is valid per [Product snippet guidelines](https://developers.google.com/search/docs/appearance/structured-data/product-snippet); only for deals that show those facts on the page. If used, include `priceCurrency` matching the region (INR, USD, GBP, AED, CAD, AUD, SGD, EUR) and a `priceValidUntil` that is true.

```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Amazon UK Coupons & Promo Codes",
  "url": "https://couponkodee.com/uk/store/amazon-uk",
  "dateModified": "2026-11-27",
  "isPartOf": { "@id": "https://couponkodee.com/#website" },
  "breadcrumb": { "@id": "https://couponkodee.com/uk/store/amazon-uk#breadcrumb" }
}
```
`dateModified` must equal the visible "Updated" date and change only when content changes.

### Article for guides (future)

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Why your coupon code is not working: 9 common causes",
  "datePublished": "2026-12-01",
  "dateModified": "2026-12-01",
  "author": { "@type": "Person", "name": "{real author}", "url": "https://couponkodee.com/about/{author}" },
  "publisher": { "@id": "https://couponkodee.com/#organization" }
}
```
Use a real named author with a profile page. Do not invent authors.

## What not to add

- Review, AggregateRating or Rating (no genuine, visible, first-party reviews exist).
- Awards, member counts, or "2.5M shoppers" in schema (unverified).
- SoftwareApplication, VideoObject, Service (no such content on the site).
- `speakable` or other experimental types.

## Implementation notes

- Keep one builder file (`lib/structured-data.ts` already exists) and render JSON-LD server side with the existing `toJsonLd` escape.
- Absolute URLs from `SITE_ORIGIN` only.
- Validate each template once per page type in the Rich Results Test, then watch GSC Enhancements (Breadcrumbs). **Needs Search Console.**
