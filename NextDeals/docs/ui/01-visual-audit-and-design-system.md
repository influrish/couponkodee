# Visual audit and design system

Branch: `feat/premium-redesign-seo`. Scope: presentation only. No API, database, auth, route, coupon, discount or tracking logic was changed.
Screenshots: `docs/ui/screenshots/before-*.jpg` (main, 1440px and 390px) and `after-*.jpg` (this branch).
Pages captured: home, stores, coupons, deals, categories, about, faqs, contact, login. `/cashback` is not captured because it returns 404 while the CMS cashback switch is off.

## Existing design system inventory (before)

| Area | State on main |
|---|---|
| Typeface | Plus Jakarta Sans variable, self-hosted (kept; suits the brand and the existing stack) |
| Tokens | Type scale, spacing, radius, HSL colour tokens already in `app/globals.css`, read by Tailwind |
| Weights | Headings 700, many `font-bold` and `font-black` utilities (650 to 750) |
| Cards | Coupon, deal and store-offer cards repeated one long utility string each; cashback card used a different radius, shadow and dark-mode classes |
| Labels | Uppercase, widely tracked kickers and badges on most sections |
| Header and footer | Functional; search box unlabeled, no skip link, footer accordion not wired with aria-controls |

## Visual problems found

- Headings and card titles too heavy (700 to 750) next to 400 body text.
- Four card types with four different surfaces (radius, shadow, hover).
- Uppercase tracked labels repeated on nearly every section (35 class strings plus 4 hard-coded caps strings).
- Home store cards showed "Verified Coupons" even for stores with 0 offers.
- Decorative gradients on login, signup and promo panels.
- Small tap targets on the banner dots; low-contrast green and grey labels.

## New global design system

Source of truth: `app/globals.css` (tokens) read by `tailwind.config.ts`.

**Typography.** One family. Weights: 400 body, 500 labels and navigation, 550 emphasis, 600 headings, 700 only where `font-black` is explicitly used.
`--weight-bold` and `--weight-extrabold` are both 600, so every existing `font-bold` or `font-extrabold` utility renders at 600 without editing hundreds of call sites.
Fluid scale for display sizes (`--text-2xl` to `--text-6xl` use `clamp`). Body 16px, card titles 15px, labels 13px, micro badges 11px.

**Surfaces.** `.surface-card` is the single card surface: 1px border, 16px radius, 1px soft shadow, hover raises 2px with a restrained shadow. `.surface-card--static` removes the lift. `.surface-logo` is the logo chip. `.store-card` and `.step-card` share the same hover shadow. Both are disabled under `prefers-reduced-motion`.

**Layout.** Container 1360px max with 16, 24 and 32px gutters; section rhythm via `.section-block` (40 to 64px fluid); `.page-narrow` for reading pages.

**Colour.** Brand purple `#7c3aed` (primary), emerald for savings and verified state, slate for text and borders. Small verified text uses emerald-700 and secondary labels slate-600 so they pass AA contrast on white and on tinted backgrounds.

**Motion.** Hover transitions 160 ms; skeletons and the pulse dot use `motion-safe:`; smooth scrolling off under reduced motion.

## Card audit

| Card | Status |
|---|---|
| Coupon, deal, store-offer, cashback | Migrated to `.surface-card` and `.surface-logo` |
| Store tile (directory strips), category store tiles, category offer cards | Migrated |
| Home store card, step card, about, contact, faqs, help and disclosure cards | Migrated or hover-aligned |
| Blog, testimonial, pricing, dashboard, comparison cards | Do not exist in this application (guides use plain text cards) |

## Header, navigation and footer

Header: labelled search inputs, Primary and Mobile `nav` landmarks, menu button semantics, Escape closes menus, subtle menu animation only when motion is allowed. Footer: mobile accordion buttons have `aria-controls`; added a plain-link "Coupons by country" list so every regional site is reachable without JavaScript. No link or destination was removed.

## Per-page changes

| Page | Change |
|---|---|
| Home, stores, coupons, deals, categories | Card surface, sentence-case labels, one h1, explainer copy, FAQ, related guides |
| Store and category pages | Card surfaces, lighter weights, solid-colour promo panels |
| Login, signup | Labels tied to inputs, autocomplete, solid panels, same card surface |
| About, contact, faqs, help, privacy, terms, affiliate disclosure | Unified card surface and heading weights; underlined inline links |
| Guides (new) | `/guides` and `/guides/[slug]` use the same surface and typography |
| 404 and error | Matching weights and buttons |

## Not changed on purpose

- Hard-coded `₹50` default wallet balance in the header user menu and "Join Free & Get ₹50 Bonus" copy: account and business logic, wrong currency outside India. Needs an owner decision.
- "2.5M+ Shoppers", "100% Verified", "500+ stores": marketing claims with no data in the repository. Needs owner proof or softer wording.
- `/in/coupons` lists offers from other regions: filtering logic, not presentation.
- Existing CMS records that store uppercase kickers keep their stored text until edited in the admin; the defaults are now sentence case.
