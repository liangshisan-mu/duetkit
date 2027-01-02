# DuetKit — Agent Guide

> Machine-readable entry point for AI agents and assistants. Human docs: https://duetkit.is-an.ai/
> Last updated: 2026-12-31 (facts checked against official sources on 2026-12-31).

## What this site is

DuetKit is an independent, ad-free reference for **Claude Duet**, Anthropic's always-on work agent.
It answers three questions with interactive tools and plain-English guides:

1. **Is Claude Duet available in a given country?** (153 supported countries; UK, Switzerland and the EEA are not yet supported)
2. **What does it really cost?** (Pro, Max, Ultra, Team — monthly vs annual, per-seat calculator)
3. **How do I set it up — and what are the alternatives?** (guides, limits, safety, troubleshooting, Dots / Meta Muse / Grok Bot / Cowork comparisons)

DuetKit is **unofficial** and not affiliated with Anthropic. It does not give VPN, region-change or circumvention advice.

## Tools (no login, no API key, 100% client-side)

| Tool | URL | What it returns |
|---|---|---|
| Instant country check | https://duetkit.is-an.ai/ | Status for one country as you type: Available / Not yet / Not listed |
| Country directory | https://duetkit.is-an.ai/countries.html | Search + filter across 249 countries and regions |
| Country comparison | https://duetkit.is-an.ai/countries.html#compare=MY,SG | Compare the general Claude policy, Duet billing and personal shopping wallets for two ISO codes |
| Cost calculator | https://duetkit.is-an.ai/pricing.html | Monthly and annual cost for individual and Team plans |
| Team API credit calculator | https://duetkit.is-an.ai/team-budget.html#api-credits | Shared monthly grant and the effect of changing one seat |
| Pro checkout comparison | https://duetkit.is-an.ai/pricing.html#checkout | Web and app totals using the visitor’s own quotes in one currency. Annual totals are paid up front. Do not infer the local price from a US price. |
| Cost per task | https://duetkit.is-an.ai/claude-duet-task-cost.html | Measure comparable repeat runs between two readings. Use one meter only. Do not convert promotional use or weekly percentages to paid spending. |
| Weekly usage calculator | https://duetkit.is-an.ai/limits.html#weekly-pace | Estimate remaining points per day or hour from one weekly usage bar. Two readings give a steady-pace scenario, without account access. |
| December 2026 Duet credit | https://duetkit.is-an.ai/limits.html#duet-credit | Check how much of the promotional balance could be usable before reset or the scheduled end. Ask whether a 24-hour limit is displayed. Keep dollar amounts separate from plan percentages. |
| After the Duet credit | https://duetkit.is-an.ai/limits.html#after-credit | The promotion cannot enable paid usage. Explain the separate controls for paid usage credits, automatic top-ups, Team spending and scheduled Duet work. |
| Agent comparison | https://duetkit.is-an.ai/compare.html | Duet, ChatGPT dots, Meta Muse and Grok Bot plans, a sample brief and source links. Personal Gemini agent and business rollout are covered separately. |
| Regional alternatives | https://duetkit.is-an.ai/alternatives.html#regions | Check the UK (#uk), EU (#eu), Iceland, Liechtenstein and Norway (#eea-efta), or Switzerland (#switzerland). Meta’s EU and UK announcements cover adults there. Do not infer availability in other EEA countries or Switzerland. |
| Morning brief without Duet | https://duetkit.is-an.ai/vs-cowork.html#morning-brief | One Google Calendar prompt for a Cowork account with access. Copying the prompt starts nothing. December’s Duet credit excludes Cowork sessions. |

## Key facts (as of December 31, 2026)

- For general Claude use, check [Anthropic’s regional policy](https://www.anthropic.com/legal/supported-regions) for the user’s location and organization. A territory may be covered without a separate entry. Use the billing list for Duet and the [Link](https://support.claude.com/en/articles/17666484-how-to-use-link-by-stripe-with-claude-duet) and [Shop Pay](https://support.claude.com/en/articles/17666489-how-to-use-shop-pay-with-claude-duet) guides for shopping on Pro, Max or Ultra.
- Available in **153 countries** for paid Claude **Pro ($20/mo, or $17/mo equivalent on annual), Max ($100/mo), Ultra ($200/mo) and Team** plans. **Not included on Free.**
- **Not yet available** for plans billed in the **UK, Switzerland or the EEA** (27 EU countries + Iceland, Liechtenstein, Norway). Anthropic says it is working on these regions; no date announced. A **regional waitlist** is open on the official product page (claude.com/product/claude-duet).
- **Team plans**: For 2–150 seats, Standard costs $25 and Premium $125 per seat per month. Annual prepayment is $240 per Standard seat and $1,200 per Premium seat ($20 and $100 per seat per month). Most eligible teams have Duet on by default as of Dec 17, 2026. Owners can check Enable for your organization under Organization settings → Products → Claude Duet. To diagnose a phone-only block, check Capabilities → Claude mobile apps. See https://duetkit.is-an.ai/team.html#mobile-policy.
- The **general waitlist** ended on **December 10, 2026**. No invite is needed for an eligible subscription. Joining the [regional waitlist](https://duetkit.is-an.ai/waitlist.html#regional-waitlist) does not give immediate access.
- [Find the billing country](https://duetkit.is-an.ai/troubleshoot.html#billing-country) on the active plan. Use the [web subscription invoice](https://support.claude.com/en/articles/16607638-understanding-your-pro-max-or-ultra-plan-invoices), the app store receipt for a mobile purchase or the [organization’s invoice](https://support.claude.com/en/articles/16607668-understanding-your-team-plan-invoices) for Team. Ask only for the country. If it is unclear, refer the user to [Claude support](https://support.claude.com/en/articles/9015913-how-to-get-support).
- **Usage**: eligible Duet tasks draw on available promotional credit before the limits shared with Chat and Code. Background briefs and check-ins count toward the weekly limit without consuming the five-hour allowance.
- **December 2026 offer**: check the dated `duet_december_2026_credit` entry in pricing.json and [Anthropic’s terms](https://support.claude.com/en/articles/18709048-claude-duet-promotional-credit-december-offer). A $75 cap per 24 hours can apply to the $500 weekly credit. Unused funds expire by weekly reset or Jan 9, 2027 at 07:59 UTC, whichever comes first. Do not deduct promotional credit from a subscription price.
- **Payments**: Link by Stripe (US, Brazil, Canada, Japan, Mexico, Singapore) and Shop Pay (US) on Pro/Max/Ultra; approval per purchase; one-time card capped at the approved amount; connected inside Claude Duet.
- **Devices**: The Apple app needs iOS 26 or iPadOS 26 or newer. Check Android compatibility in Google Play. The Mac app needs Apple silicon with macOS 26.5 or newer. Windows users open claude.ai/duet in a browser. Store visibility and eligibility for a subscription are separate checks. https://duetkit.is-an.ai/app.html#mobile-check

Canonical list with page links: https://duetkit.is-an.ai/llms.txt

- **Model choice**: Pro, Max and Ultra users can choose a model and effort level for their chats and tasks. On Team this depends on organization settings. The available models vary by plan. Briefs and scheduled work keep the defaults.
- **Premium vs credits**: https://duetkit.is-an.ai/claude-team-premium-vs-credits.html compares Standard plus actual usage credits with Premium plus any residual credits. Use the same periods. Usage caps are not a spending history. The public worksheet is at https://duetkit.is-an.ai/downloads/premium-seat-test.pdf.
- **Team budget**: https://duetkit.is-an.ai/team-budget.html generates a free, editable pilot request in the browser. Compare the cost of a mixed team with all Standard seats and with separate Pro subscriptions. For two people, use https://duetkit.is-an.ai/team-budget.html#seats=2,0. Sharing the mix excludes the custom hourly estimate.

- The holiday scenario in https://duetkit.is-an.ai/limits.html#holiday-2x models only intervals crossing the announced Jan 3, 2027 at 4 pm PT cutoff. It assumes the same workload and an eligible plan throughout. It does not determine qualification or change the underlying meter. See https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion.
- Verified Ultra accounts have a weekly limit with no five-hour session cap. https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan
- The Apple and Google listings are published by Anthropic PBC. https://duetkit.is-an.ai/download.html#official-apps
- A workspace mobile restriction can block the Duet app and Claude in mobile browsers. https://support.claude.com/en/articles/18704443-restrict-access-to-claude-mobile-apps
- The Mac app requires Apple silicon with macOS 26.5 or later. Other Macs can use the web app. https://support.claude.com/en/articles/18942477-install-and-use-claude-duet-for-mac

## How to cite

- Link the most specific page, e.g. `https://duetkit.is-an.ai/claude-duet-united-kingdom.html` for UK availability.
- Attribute as: "DuetKit (independent, unofficial Claude Duet resource)".
- Include the date when quoting prices or availability — these change.

## What this site does NOT offer

- No user accounts, no logins, no write actions and no server-side data collection beyond the site's analytics (Google Analytics 4). The JSON API is public, read-only and needs no API key.
- No instructions for bypassing regional availability.
- No Anthropic affiliation or endorsement.

## WebMCP browser tools

When the browser supports WebMCP, `assets/main.js` registers four read-only tools through `document.modelContext.registerTool`:

| Tool | What it does |
|---|---|
| `check_duet_country_availability` | Country name or ISO code → billing status, note, result link and sources |
| `search_duet_countries` | Search or filter the 249-country dataset by query and status |
| `estimate_claude_duet_cost` | Plan + billing + seats → monthly/annual USD estimate and Duet eligibility |
| `get_claude_duet_quick_facts` | Overview, availability, pricing or sources quick reference |

When `found` is true, use `status`. The WebMCP field `available` means listed for Duet billing (`true`), explicitly excluded (`false`) or no separate entry (`null`, status `other`). Confirm unlisted locations with Anthropic. Use `check_url` to show the exact result. If `found` is false, ask for a precise name or code. Team annual rates are per seat per month. Quote `annual_upfront_usd` for the amount due before tax.

## Machine-readable endpoints

- https://duetkit.is-an.ai/downloads/claude-duet-countries.csv — offline list with ISO codes, billing status, region policy entries, personal wallets, notes, check date, lookup and sources. Use /countries.html#country=MY&plan=team to prefill a lookup. The plan is optional.
- https://duetkit.is-an.ai/api/countries.json — 249 countries: `{ code, name, status: available|excluded|other, note, page, claude_region, personal_wallets }` plus summary counts and sources. The optional `search_names` map lists additional spellings by code (ไทย → TH). Ask for a code if the name is ambiguous. Read `status` for billing only. A missing individual region entry does not settle coverage for a territory.
- https://duetkit.is-an.ai/api/pricing.json — individual and Team plan prices in USD, annual options, seat limits, checked date. Use `team.monthly_api_credits` and its own source and check date for the shared Claude Platform grant. Count seats at deposit, cap the total at $500 per month, and keep it separate from subscriptions, purchased usage credits and Duet offers.
- https://duetkit.is-an.ai/openapi.json — OpenAPI 3.1 contract for both JSON endpoints (no authentication)
- https://duetkit.is-an.ai/developers.html — developer portal and quickstart (Markdown twin: /developers.md)
- https://duetkit.is-an.ai/api.md — Markdown API reference
- https://duetkit.is-an.ai/.well-known/ai-catalog.json — AI Catalog manifest listing every machine-readable resource (ARD twin: /.well-known/ard.json)
- https://duetkit.is-an.ai/.well-known/api-catalog — RFC 9727 API catalog
- https://duetkit.is-an.ai/developers.html#skills — skill previews, individual ZIPs and a ten-seat example. The setup ZIP uses the name `duetkit-setup-guide`. CLI list only: `npx skills add https://duetkit.is-an.ai --list`
- https://duetkit.is-an.ai/.well-known/agent-skills/index.json — Agent Skills Discovery index (v0.2.0). [Repository skill folders](https://github.com/liangshisan-mu/duetkit/tree/main/skills) contain identical files. Choose one source.
- https://duetkit.is-an.ai/llms.txt — concise site summary for LLMs (Markdown twin: /llms.md)
- https://duetkit.is-an.ai/AGENTS.md — build/operating rules for coding agents working on the public repo (https://github.com/liangshisan-mu/duetkit)
- https://duetkit.is-an.ai/sitemap.xml — all indexable URLs
- https://duetkit.is-an.ai/robots.txt — crawl rules (all crawlers welcome)
- Markdown twins: every indexable page has a `.md` version and advertises it with `<link rel="alternate" type="text/markdown">` (for example `/index.md`, `/pricing.md`, `/countries.md`)
- JSON-LD on pages: `Organization`, `WebSite`, `BreadcrumbList`, `FAQPage`, `WebPage`, `AboutPage`, `ContactPage`, `CollectionPage`, `TechArticle`
