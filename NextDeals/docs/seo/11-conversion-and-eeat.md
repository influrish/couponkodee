# E-E-A-T, trust and conversion

Based on reading the rendered local pages (`/in/about`, `/in/contact`, `/in/affiliate-disclosure`, `/in/faqs`, `/in/store/amazon`, `/in/signup`, home). No credentials, testimonials, clients or experience are invented below; where content is missing, the owner must supply true facts.

## E-E-A-T findings

| Signal | Finding (Verified) | Recommendation |
|---|---|---|
| Company identity | About page has no company legal name, founders, team, founding date or location. Contact lists emails and "CouponKodee Savings Network, Cyber City, Gurugram, India" (accuracy not verified). | Add the registered company name, country of registration, and real contact details the owner confirms. |
| People and authorship | No team page, no author names or profiles. | Add a short team or editors page with real names, roles and a line of relevant experience. Add author and reviewer names to guides. |
| Verification claims | About says "Every coupon and discount code listed on CouponKodee is tested and updated regularly by our editorial team"; hero says "100% Tested Daily". No method is published. | Publish `/how-we-verify` describing the actual process, frequency and what "Verified" means. If testing is automated or partial, say so. Change "100%" if not literally true. |
| Scale and social proof claims | Signup page: "Join 2.5M+ smart shoppers saving millions every month". Footer: "500+ top online stores". Home hero badge: "₹500+ Cr Saved". Home says "View all 31 stores" for India and the sitemap lists 72 store pages across all regions. | Replace with figures the owner can document (and date them), or remove. These are claims regulators (ASCI in India, FTC in the US, ASA in the UK) expect to be substantiated. |
| Affiliate transparency | Affiliate Disclosure page is thorough (FTC and ASCI named, programs listed, "zero cost to you", editorial independence). Footer shows a short statement on every page. | Good. Add a one-line disclosure near the first offer on money pages (FTC and ASA expect it close to the link). Link it from store pages. |
| Region fit | About copy says "make every shopping rupee stretch further", India-specific while the site serves 8 regions. Disclosure mentions only the FTC and ASCI. | Write region-neutral About text; add region-specific disclosure lines (UK ASA/CMA, EU) as legal advice allows. |
| Policies | Privacy and Terms exist, "Last updated: September 2026". | Review with legal for GDPR (EU, UK), DPDP (India), CCPA (US). Add a cookie consent mechanism before using non-essential tracking in the EU and UK (GA4 is loaded for everyone today). |
| Contact | Contact form works (e2e test passes), promises response in "24-48 business hours". | Keep the promise true. Add a visible "Report a bad code" path. |
| Reviews and testimonials | None on the site. | Do not add any until real, attributable ones exist. Never add schema ratings without visible, genuine reviews. |
| Footer social links | Telegram and WhatsApp links point to `https://t.me` and `https://whatsapp.com` (placeholders). | Use real community links or remove, since dead links hurt trust. |
| Copy quality | "a Amazon coupon", "1 verified Amazon UK offers", footer "coupons, deals and deals portal". | Fix (small, visible quality signals). |

## Conversion recommendations

What conversion means here: copy or reveal a code and click out to the merchant (affiliate click), newsletter signup, account signup.

| Area | Finding | Recommendation |
|---|---|---|
| Store page above the fold | Shows verified status, offer count, a primary "Shop at {store}" button, tabs and the best offer first (good). Verified in rendered text. | Keep. Add "last tested {date}" next to each code (needs data). |
| Offer buttons | Buttons say "Show Code" and "Get Deal" and open the merchant in a new tab. | Good clarity. Add `rel="sponsored"` (T12). |
| Zero-offer stores | A store with 0 offers shows a page with little to do. | Show alternatives (similar stores with live offers) or noindex such pages. |
| Newsletter | Present on home ("Get the Best Deals in Your Inbox") with a "No spam, unsubscribe anytime" line. | Offer a country selector in the form so alerts are relevant; confirm double opt-in and consent text with legal. |
| Navigation clarity | Header: Home, Stores, Categories, Coupons, Deals (Cashback appears when enabled). Search box in header. | Good. Add "Guides" once published. |
| Country experience | Visitors are redirected to a region by cookie or IP (307). Region selector exists. | Show the detected country in the header and let people switch without losing the page (already localised links). |
| Mobile | No horizontal overflow on 10 pages at 390 px (Verified in the redesign phase). | Run touch-target checks (48 px) with Lighthouse or axe after deploy. |
| Measurement | GA4 loads. Conversion events were not audited. | Define events: `coupon_copy`, `outbound_click`, `newsletter_signup`, `signup`. **Needs GA4 access** to verify they fire. |

## What not to do

No fake counters, fabricated testimonials, stock-photo "team", invented awards, or review markup. Do not claim partnerships or certifications that do not exist.
