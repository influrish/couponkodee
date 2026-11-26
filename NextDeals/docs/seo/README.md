# CouponKodee SEO, GEO and AI visibility documents

Prepared 27 Nov 2026 for the coupon, deals and cashback site (worldwide, 8 countries plus Global). Start with `00-summary.md`.

| File | Contents |
|---|---|
| `00-summary.md` | Scope, crawl coverage, headline verified findings, prioritised P0 to P3 plan |
| `01-url-inventory.csv` | 162 local URL variants (18 page patterns x 9 regions): status, page type, keyword, issues, fix, current title and description; plus live status sample |
| `02-technical-issue-register.md` | Verified technical issues with evidence, status and validation |
| `03-keyword-map.md` | Keyword clusters and page mapping (no volumes: needs tools) |
| `04-content-gap-and-topic-clusters.md` | Content gaps, cluster architecture, 12 content briefs, authority roadmap |
| `05-geo-ai-visibility.md` | Generative engine optimisation audit and strategy |
| `06-ai-crawler-policy.md` | Crawler table, policy options for the owner, llms.txt assessment |
| `07-internal-linking-and-architecture.md` | Existing link audit, target architecture, 29 link recommendations |
| `08-schema-recommendations.md` | Structured data audit and corrected JSON-LD examples |
| `09-backlinks-digital-pr.md` | White-hat link and digital PR strategy (profile audit needs tools) |
| `10-competitor-analysis.md` | Eight competitors, sourced observations, what needs tools |
| `11-conversion-and-eeat.md` | Trust, E-E-A-T and conversion findings |
| `12-roadmap-30-60-90.md` | 30, 60 and 90 day roadmap with owners, validation and tool needs |

**How to read the labels:** *Verified* means checked by command or code during this audit; *Recommendation* means judgement; *Fixed in branch* means implemented on `feat/premium-redesign-seo` and tested locally but not deployed and not verified on the live site.

**Regenerating the inventory:** the CSV was produced by fetching the local dev server (port 3100) for each URL, then re-fetching failures serially. Re-run after changes to confirm titles, descriptions and statuses.
