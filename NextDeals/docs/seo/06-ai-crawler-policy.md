# AI crawler accessibility and policy

The access policy is the **site owner's decision**. This file explains the options; it does not recommend unrestricted access.

## Current state (Verified)

- Live robots.txt contains only Cloudflare's managed comment block (content signals definitions for `search`, `ai-input`, `ai-train`) and **no rules**: no `User-agent`, `Allow`, `Disallow` or `Sitemap` lines. The comment text says signals that are not stated mean the operator "neither grants nor restricts permission". The actual signal values (yes or no) were not present in the text fetched, so the stated preference is effectively neutral.
- Branch adds `app/robots.ts` (all bots: allow `/`, disallow `/admin`, `/api/`, `/out`; sitemap line). Not deployed.
- Content is server rendered (offers appear in HTML), so crawlers that do not run JavaScript can read it.
- `/llms.txt` returns 404.

## Crawler table

Purposes are from each vendor's documentation as commonly published; confirm current names and behaviour in the vendor docs before editing robots.txt, as these change.

| Crawler (user agent) | Operator | Purpose | Search or training | Effect of blocking |
|---|---|---|---|---|
| Googlebot | Google | Crawling for Google Search (including AI Overviews and AI Mode, which use the Search index) | Search | Disappears from Google Search and AI features |
| Google-Extended | Google | Control token for use in Gemini model training and grounding (not a separate crawler) | Training and some grounding | No effect on Search ranking; opts out of those uses |
| Bingbot | Microsoft | Bing index, which also feeds Copilot and other products | Search | Loses Bing and Copilot visibility |
| OAI-SearchBot | OpenAI | Index for ChatGPT search results | Search | Not shown in ChatGPT search |
| GPTBot | OpenAI | Collecting content that may be used to train models | Training | No effect on ChatGPT search inclusion |
| ChatGPT-User | OpenAI | Fetches pages when a user asks ChatGPT to open a link | User action | Users cannot fetch the page in ChatGPT |
| PerplexityBot | Perplexity | Index for Perplexity search results | Search | Not listed in Perplexity |
| Perplexity-User | Perplexity | User-triggered fetches | User action | Same idea |
| ClaudeBot | Anthropic | Collecting content that may be used for model training | Training | Opts out of training use |
| Claude-SearchBot | Anthropic | Improves search result quality for Claude | Search | Reduces visibility in Claude search |
| Claude-User | Anthropic | User-triggered fetches | User action | Fetch blocked |
| CCBot | Common Crawl | Open web archive used by many model builders | Training (indirect) | Opts out of that dataset |
| Applebot / Applebot-Extended | Apple | Search and Siri; Extended controls AI training use | Search / training | Per token |
| Bytespider and other aggressive scrapers | ByteDance and others | Bulk crawling | Training | Often blocked for load reasons |

Important: robots.txt is advisory. Well-behaved bots obey it; scrapers do not. Use Cloudflare bot management for enforcement. Verify real bots with reverse DNS or published IP ranges, because user agents can be spoofed.

## Policy options (owner decides)

| Option | What it means | Pros | Cons |
|---|---|---|---|
| A. Open to search and AI search, closed to training | Allow Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot; disallow GPTBot, ClaudeBot, CCBot, Google-Extended | Keeps discoverability, limits training use of the offer data | Training opt-out may reduce long-term familiarity of models with the brand; not enforceable on bad actors |
| B. Fully open | Allow all | Maximum exposure | No say over training use; content can be reproduced without referral |
| C. Search only (classic) | Allow Googlebot and Bingbot only | Simple | Absent from ChatGPT and Perplexity search results |
| D. Closed | Disallow AI bots entirely | Control | Loses AI referrals; Cloudflare content signals still apply separately |

**Suggested default for discussion: Option A**, because the business benefits from being cited and linked, while its main asset (a tested offer database) is something the owner may not want to donate to training sets. This is a recommendation, not a decision.

Example robots.txt block for Option A (merge with `app/robots.ts` rules):

```
User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /
```

Keep the `Disallow: /admin`, `/api/`, `/out` rules for all agents (a bot with its own group ignores the `*` group, so repeat the disallows in each group).

## llms.txt assessment

- `llms.txt` is a community proposal for a Markdown file that lists key pages for language models. It is **not** a confirmed Google ranking factor, and no major AI search vendor was found (in this audit) confirming it as an indexing mechanism. Re-check current vendor statements before investing. Treat it as optional and low cost.
- If added: a short file at `/llms.txt` with the site description, link to `/how-we-verify`, `/stores`, `/coupons`, regional hubs, and the sitemap. Estimated effort: under an hour. Expected impact: unproven. Do not prioritise over canonical, sitemap, content and trust fixes.

## Verification after deploy

1. `curl https://couponkodee.com/robots.txt` shows both Cloudflare comments and our rules.
2. Cloudflare Analytics or logs: filter by user agent for each bot above.
3. Bing Webmaster Tools URL inspection for a store page (feeds Copilot).
4. Manual prompt check in ChatGPT search and Perplexity, a week after submission.
