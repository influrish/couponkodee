# Accessibility, performance and regression report

All results below were produced on a local production build (`next build` then `next start`, port 3100, local MongoDB), not on the live site. Nothing here has been deployed.

## Accessibility (WCAG 2.2 AA)

**Automated, axe-core 4.10.2 (tags wcag2a, wcag2aa, wcag21aa, wcag22aa).** 16 pages (home, stores, coupons, deals, categories, category, store, about, faqs, contact, login, signup, help, privacy, guides index, a guide) at 1440px and 390px: 0 violations on the final scan.
Violations found and fixed along the way: colour contrast on green "Verified" text (3.76:1) and the grey "Region:" label (4.43:1); banner dot tap targets under 24px; mailto links in running text without an underline.

**Lighthouse accessibility:** 100 on home, coupons and deals on the final build (earlier runs scored 98 to 99; the remaining findings were redundant alt text on home category images, a country button whose accessible name did not contain its visible text, and a heading level skip on coupons and deals, all fixed and re-measured).

**Keyboard and screen reader (verified by Playwright):** skip link is the first Tab stop and moves focus to `#main-content`; header search has an accessible name; Escape closes the mobile menu; every checked page has exactly one h1; login and signup labels are linked to inputs.

**Not done:** manual screen-reader testing (VoiceOver, NVDA) and a full manual keyboard walk-through of every modal. Automated tools find roughly a third of issues, so treat AA as "no automated violations", not as a certificate.

## Responsive

Horizontal overflow measured on 15 pages at 390, 820, 1280 and 1440px: 60 combinations, 0 overflow, all HTTP 200. Screenshots were reviewed by eye for home, coupons, store (desktop), category (mobile) and login. The other pages were verified by the measurements above, not by visual review.

## Performance (Lighthouse 12, mobile profile, simulated throttling, local production build)

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| /in | 88 | 100 | 100 | 100 | 3.8 s | 0 | 90 ms |
| /in/coupons | 93 | 100 | 100 | 100 | 3.0 s | 0 | 120 ms |
| /in/deals | 93 | 100 | 100 | 100 | 3.1 s | 0.001 | 120 ms |

Earlier clean-build runs, before the last three small accessibility edits: /in/stores 95 (LCP 2.9 s) and a guide page 96 (LCP 2.4 s). Run-to-run variation on this machine is a few points (home measured 88 to 90).

Caveats: lab numbers on one machine, not real-user data; INP cannot be measured in the lab (use Search Console Core Web Vitals after release). No "before" Lighthouse baseline was captured on `main`, so there is no before/after comparison. An earlier run reported scores of 34 to 47 because a dev server was writing into the same `.next` folder; it was discarded and the numbers above come from a clean rebuild.
Changes affecting speed: lazy loading and async decoding on 15 image tags, `fetchPriority=high` on the first hero banner, no new client libraries. Images remain plain `<img>` (not `next/image`) on purpose: they are small logos and SVG banners from the CMS with `onError` fallbacks, and the Cloudflare Worker deployment needs separate image-optimisation setup, so a blind swap could break logos in production.

## Functional regression

| Check | Result |
|---|---|
| Unit tests (vitest) | 286 of 286 pass |
| End-to-end tests (Playwright) | 12 of 12 pass on the production build (homepage, header search, 404, unknown store slug, /out redirects and host guard, contact form, signup redirect guard, 4 accessibility tests) |
| `next build` | passes |
| `tsc --noEmit` | passes; lint shows only existing `no-explicit-any` warnings |
| Coupon "Copy Code" | opens the tracked `/out?...` link in a new tab, copies the code (clipboard `COSTCO50`), opens the coupon dialog |
| Coupon search | 51 results narrowed to 8 for "amazon" |
| Category filter | 51 narrowed to 12 for Fashion |
| Stores directory search | 144 store links narrowed to 6 for "zomato" |
| Store page primary CTA | links to `/out?url=...&merchant=amazon` |
| Login with a wrong password | API returns 401 and the page shows "The email or password provided is incorrect." |
| Country links in the footer | /in /us /uk /ae /ca /au /sg /de /global all return 200 |
| Guides | 8 guides listed, each opens with one h1 |

**Not tested:** a successful login and account actions (no test account), signup creating a real user, newsletter submission to a real list, cashback flows (feature switched off in the CMS), the region/country selector dropdown click-through on every page, admin panel and API behaviour on Render, anything on the live site.
The first run of my hands-on script reported three failures; all three were script mistakes (it clicked the header search box instead of the page controls), re-checked individually and confirmed working. API endpoints, request and response shapes, database schemas and auth logic were not modified (see `git diff 4c827d6 --stat`).

## Implementation checklist

- [x] Work on a dedicated branch (`feat/premium-redesign-seo`), commits per theme
- [x] Design tokens centralised in `globals.css`
- [x] One card surface across offer, store, content and form cards
- [x] Typography weights lightened site-wide, kickers sentence case
- [x] Header, footer, forms, skip link, labels, focus and reduced motion
- [x] Responsive overflow check at four widths
- [x] Automated accessibility scan, zero violations
- [x] Lighthouse on four page types
- [x] Functional regression pass (list above)
- [ ] Manual screen-reader pass
- [ ] Before/after Lighthouse comparison (no baseline was captured)
- [ ] Owner decisions: marketing claims, hard-coded wallet bonus, region filtering
- [ ] Approval, push and deploy (not done)
