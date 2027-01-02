# DuetKit — Claude Duet tools and guide (unofficial)

> Free, independent tools and plain-English guides for Claude Duet, Anthropic's always-on work agent: country availability, cost calculator, agent comparison, setup guide, free-plan rules and troubleshooting. Not affiliated with Anthropic. Last updated December 31, 2026.

> Agent quick-reference (tools, key facts, citation rules): https://duetkit.is-an.ai/agent.md
> Sitemap: https://duetkit.is-an.ai/sitemap.xml · Site language: English · No login, all tools run in the browser.
> Machine-readable data: https://duetkit.is-an.ai/api/countries.json (249 locations with Duet billing, Claude regional policy entries, personal wallets, guide links and an optional search_names map of local spellings by code) · https://duetkit.is-an.ai/api/pricing.json (plan prices, checked Dec 31, 2026) · https://duetkit.is-an.ai/openapi.json (OpenAPI 3.1 contract)
> [WebMCP country lookup](https://duetkit.is-an.ai/developers.html): for matched locations, `available` is true if listed, false for explicit exclusions and null for unlisted billing locations. Confirm unlisted locations with Anthropic.
> Agent discovery: https://duetkit.is-an.ai/.well-known/ai-catalog.json (AI Catalog / ARD manifest) · https://duetkit.is-an.ai/.well-known/agent-skills/index.json (Agent Skills) · every content page has a Markdown twin by replacing .html with .md (for example https://duetkit.is-an.ai/index.md)

## Key facts

- Claude Duet is available in 153 countries for paid Claude Pro, Max, Ultra and Team plans. Not available on the Free plan.
- Not yet available for paid plans billed in the UK, Switzerland or the EEA (27 EU countries plus Iceland, Liechtenstein and Norway). A regional waitlist for these regions is open on the official Claude Duet product page (claude.com/product/claude-duet); no launch date announced.
- Claude Pro costs $20/month, or $17/month equivalent with annual billing ($200 up front). Max is $100/month and Ultra is $200/month. For Team (2–150 seats), a Standard seat is $25 monthly or $240 up front for the year. A Premium seat is $125 monthly or $1,200 up front for the year.
- Claude Duet opened a waitlist-free general launch on December 10, 2026. Most eligible teams had Duet switched on by default on December 17, 2026. Owners can change the setting.
- Claude Duet shares the same usage pool as Claude Chat and Claude Code. Background briefs and check-ins count toward the weekly limit, not the 5-hour limit.
- Payments: Claude Duet supports Link by Stripe (US, Brazil, Canada, Japan, Mexico, Singapore) and Shop Pay (US) on Pro, Max and Ultra plans. It asks before each purchase, and every approved purchase uses a one-time card capped at the approved amount. Wallets are connected inside Claude Duet, not the connectors directory.
- Alternatives: [OpenAI dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) on eligible ChatGPT Plus and Pro accounts for adults in the EEA, UK and Switzerland. Meta offers free Muse usage to adults in the [EU](https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/) and [UK](https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/). Those announcements do not establish access in Iceland, Liechtenstein, Norway or Switzerland. [Grok Bot](https://docs.grok.com/x-subscription/grok-bot) is included on Premium, Super and Ultra under The X Subscription. Plus excludes it. Google’s [personal agent](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/) and [business rollout](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/) have different availability.

## Citable answers (short answers with sources)

- How much API credit does a Claude Team get? An owner can claim a shared monthly grant of $20 per Standard seat plus $100 per Premium seat, up to $500 for the team. Eight Standard and two Premium seats give $360. It covers eligible Claude Platform usage and cannot pay for seats or raise Duet limits. [Official rules](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans) checked January 2, 2027. [Calculate a seat change](https://duetkit.is-an.ai/team-budget.html#api-credits).
- Can Claude be supported where Duet is unavailable? Yes. The UK is named in Anthropic’s [regional policy](https://www.anthropic.com/legal/supported-regions), but a UK-billed plan is excluded from [Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet).
- Can Duet work without shopping wallets? Yes. As of December 31, 2026, Pro, Max and Ultra users can use [Link in Duet](https://support.claude.com/en/articles/17666484-how-to-use-link-by-stripe-with-claude-duet) in the US, Brazil, Canada, Japan, Mexico and Singapore. [Shop Pay](https://support.claude.com/en/articles/17666489-how-to-use-shop-pay-with-claude-duet) is listed only in the US. These wallets are for approved purchases inside Duet.

DuetKit summaries checked against Anthropic's official pages on December 31, 2026. Check current official terms before buying.

- Q: How many countries have Claude Duet? A: 153 countries and regions as of December 31, 2026; paid plans billed in 32 markets (30 EEA countries, the UK and Switzerland) are not yet supported. Source: https://duetkit.is-an.ai/claude-duet-statistics.html
- Q: How much does Claude Duet cost? A: There is no separate Duet fee; it requires Claude Pro at $20/month (about $17/month billed annually at $200 up front), Max at $100/month, Ultra at $200/month, or a Team plan. Claude Free does not include Duet. Source: https://duetkit.is-an.ai/pricing.html
- Q: Is Claude Duet free? A: No. It is included with paid Claude plans only, not on the Claude Free plan. Source: https://duetkit.is-an.ai/free.html
- Q: When did Claude Duet launch? A: It opened as a waitlisted research preview on October 21, 2026 and became generally available when the waitlist was lifted on December 10, 2026; most eligible teams got it by default on December 17, 2026. Owners can turn it off. Source: https://duetkit.is-an.ai/claude-duet-statistics.html
- Q: What is Claude Duet? A: Anthropic's always-on work agent that sends scheduled briefs, checks connected apps, works in its own cloud computer and asks before consequential actions. Source: https://duetkit.is-an.ai/what-is-claude-duet.html
- Where can I find the billing country for Claude Duet? For a web subscription, view the latest invoice in Settings → Billing. For a store purchase, check the Apple or Google Play receipt. For Team, ask an owner to check the organization’s invoice. If the country is unclear, contact Claude support. [Personal invoices](https://support.claude.com/en/articles/16607638-understanding-your-pro-max-or-ultra-plan-invoices) · [Team invoices](https://support.claude.com/en/articles/16607668-understanding-your-team-plan-invoices) · [Support](https://support.claude.com/en/articles/9015913-how-to-get-support)
- Q: Does Claude Duet work in the UK, Switzerland or the EEA? A: Not yet, as of December 31, 2026; eligibility follows the billing country of the paid plan. A regional waitlist is open on the official Claude Duet product page (claude.com/product/claude-duet). Source: https://duetkit.is-an.ai/countries.html
- Q: Can Claude Duet buy things for me? A: Only with your approval per purchase. Link by Stripe works in the US, Brazil, Canada, Japan, Mexico and Singapore; Shop Pay works in the US; both are Pro, Max and Ultra features, and each approved purchase uses a one-time card capped at the approved amount. Source: https://duetkit.is-an.ai/safety.html
- Q: Can I install Claude Duet on an Intel Mac? A: Use the web app. The Mac app needs Apple silicon and macOS 26.5 or newer. Source: https://support.claude.com/en/articles/18942477-install-and-use-claude-duet-for-mac
- Q: Does Claude’s holiday 2× rate clear previous usage? A: No. From Dec 21, 2026 at 11 am PT until the scheduled end on Jan 3, 2027 at 4 pm PT, qualifying plan usage counts at half rate. The separate reset expired Dec 24. Paid credits and the API are excluded. See [Anthropic’s conditions](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion) and [the cutoff example](https://duetkit.is-an.ai/limits.html#holiday-2x).
- Q: Can I have a Claude weekly limit without a five-hour session cap? A: Yes, verified Ultra accounts have weekly limits without a session cap. Source: https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan
- Q: Which devices support the Claude Duet app? A: The Apple listing requires iOS 26 or iPadOS 26 or later. Google Play shows Android compatibility by device. The Mac app needs Apple silicon and macOS 26.5 or later. Use claude.ai/duet on Windows. Source: https://duetkit.is-an.ai/app.html
- Q: Why is Duet blocked on my work phone but available on my computer? A: A Team owner can enable Duet under Products while restricting mobile apps under Capabilities. Both mobile block options also cover Claude in mobile browsers. Source: https://duetkit.is-an.ai/team.html#mobile-policy
- Q: Does the December 2026 Duet credit double during the holiday offer? A: No. Eligible accounts can have $500 in weekly Duet credit. Check Settings > Usage for a possible $75 limit per 24 hours. Any unused amount expires at the weekly reset or by Jan 8, 2027 at 11:59 pm Pacific, whichever comes first. [December terms](https://support.claude.com/en/articles/18709048-claude-duet-promotional-credit-december-offer) · [Credit calculator](https://duetkit.is-an.ai/limits.html#duet-credit).
- Q: Will I be charged when my December Duet credit runs out? A: Exhausting the promotion does not switch on paid usage. For covered work, plan limits apply next. At a plan limit, usage credits can cover more work if enabled. Turning off auto-reload alone still lets Claude use a purchased balance. [Check the controls](https://duetkit.is-an.ai/limits.html#after-credit) · [Personal plans](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans) · [Team](https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans).
- Q: How does Claude Duet usage count against limits? A: Covered work uses any applicable promotional credit first. Duet shares the regular plan limits with Claude Chat and Claude Code. Briefs and check-ins count weekly, without using the five-hour limit. Source: https://duetkit.is-an.ai/limits.html

- Q: Can I pick a model on Pro? A: Yes. Settings lets you choose a model and effort level for chats and tasks you start. Available choices vary by plan. On Team, your organization must allow it. Briefs, check-ins and scheduled tasks use defaults. Source: https://support.claude.com/en/articles/17631495-get-started-with-claude-duet

When citing DuetKit, name the page and checked date, for example: DuetKit, "Claude Duet statistics 2026" (checked December 31, 2026), https://duetkit.is-an.ai/claude-duet-statistics.html

## Pages

- [Claude Duet statistics 2026](https://duetkit.is-an.ai/claude-duet-statistics.html): every key number in one sourced table — countries, prices, launch dates, limits
- [Home](https://duetkit.is-an.ai/): overview and instant country check
- [Countries](https://duetkit.is-an.ai/countries.html): searchable list of 249 countries and regions
- [Compare Malaysia and Singapore](https://duetkit.is-an.ai/countries.html#compare=MY,SG): compare Claude regional coverage, Duet billing and personal wallets for any two locations.
- [Country availability CSV](https://duetkit.is-an.ai/downloads/claude-duet-countries.csv): offline list of 249 billing locations with status, exceptions, source and individual lookup links. [Example Team check](https://duetkit.is-an.ai/countries.html#country=MY&plan=team).
- [Claude Duet cost per task calculator](https://duetkit.is-an.ai/claude-duet-task-cost.html) estimates consumption per repeat run and the number that fit. Use a single meter and exclude setup work. Weekly points and promo balances do not predict a bill.
- [Premium vs usage credits](https://duetkit.is-an.ai/claude-team-premium-vs-credits.html): compare up to three full months of one seat’s spending and prorate a mid-cycle upgrade.
- [Premium seat test](https://duetkit.is-an.ai/downloads/premium-seat-test.pdf): one-page printable worksheet for the time comparison.
- [Claude Team budget and approval memo](https://duetkit.is-an.ai/team-budget.html): compare Standard and Premium with separate Pro accounts, estimate break-even time and draft a one-month pilot request. For two people, US monthly billing is $40 for two Pro accounts or $50 for two Team Standard seats. Annual prepayment is $400 vs $480.
- [Cost calculator](https://duetkit.is-an.ai/pricing.html): Pro, Max, Ultra and Team cost estimates
- [Compare Pro web and app prices](https://duetkit.is-an.ai/pricing.html#checkout): use two or more checkout quotes in one currency for 1–12 months. An annual offer is paid in full up front. No currency conversion.
- [Compare](https://duetkit.is-an.ai/compare.html): Claude Duet vs OpenAI Dots vs Meta Muse vs Grok Bot
- [Setup guide](https://duetkit.is-an.ai/guide.html): six steps, first-task prompt, Team admin setup and troubleshooting
- [Guide library](https://duetkit.is-an.ai/guides.html): every DuetKit guide organized by topic
- [Claude Duet examples](https://duetkit.is-an.ai/examples.html): 8 documentation-based workflows and sample first prompts
- [Safety & permissions](https://duetkit.is-an.ai/safety.html): approval boundaries, connected-app access and Team controls
- [What is Claude Duet?](https://duetkit.is-an.ai/what-is-claude-duet.html): plain-English explanation, how it works and costs
- [Claude Duet device requirements](https://duetkit.is-an.ai/app.html): iPhone, iPad, Android and Mac checks, store availability and Windows web access
- [Download and login](https://duetkit.is-an.ai/download.html): direct App Store and Google Play listings, official Mac installation instructions and browser sign-in
- [Claude Duet vs Claude Cowork](https://duetkit.is-an.ai/vs-cowork.html) compares access, devices and permissions. [Try a single calendar brief](https://duetkit.is-an.ai/vs-cowork.html#morning-brief) in Cowork with no inbox connection.
- [Claude Duet review](https://duetkit.is-an.ai/review.html): documentation-based review, limits, and who should pay for Pro
- [Is Claude Duet free?](https://duetkit.is-an.ai/free.html): Free-plan rules and the cheapest legitimate route
- [Troubleshooting](https://duetkit.is-an.ai/troubleshoot.html) covers seven checks when Claude Duet is missing.
- [Find the billing country](https://duetkit.is-an.ai/troubleshoot.html#billing-country) covers web invoices, app store receipts and Team billing.
- [Usage limits](https://duetkit.is-an.ai/limits.html): weekly allowance calculator, two-reading pace estimate, five-hour session rules and what pauses at the cap
- [Claude Duet alternatives](https://duetkit.is-an.ai/alternatives.html): OpenAI Dots, Meta Muse, Grok Bot and Claude Cowork for users in the UK, EEA or Switzerland
- [Team settings](https://duetkit.is-an.ai/team.html): check the workspace switch, mobile restrictions and exceptions to the Dec 17, 2026 rollout
- [Regional waitlist](https://duetkit.is-an.ai/waitlist.html) for the UK, EEA and Switzerland. The general waitlist ended on Dec 10, 2026.
- [About](https://duetkit.is-an.ai/about.html): privacy, disclaimer and sources
- [Contact](https://duetkit.is-an.ai/contact.html): how to report a correction or bug through public GitHub issues
- [Developers & AI agents](https://duetkit.is-an.ai/developers.html): API endpoints, quickstart, WebMCP tools and discovery files

## Developer & agent resources

- [OpenAPI 3.1 contract](https://duetkit.is-an.ai/openapi.json): schemas for /api/countries.json and /api/pricing.json (no authentication)
- [API reference in Markdown](https://duetkit.is-an.ai/api.md): endpoints, status values, quickstart
- [API section llms.txt](https://duetkit.is-an.ai/api/llms.txt): modular index for the API section
- [Preview or download three Agent Skills](https://duetkit.is-an.ai/developers.html#skills): billing country checks, mixed-seat budgets, setup and limits. Includes individual ZIPs for Claude and a list-only CLI preview.
- [Agent Skills index](https://duetkit.is-an.ai/.well-known/agent-skills/index.json): country availability, pricing and guide skills. [The same files on GitHub](https://github.com/liangshisan-mu/duetkit/tree/main/skills).
- [AI Catalog manifest](https://duetkit.is-an.ai/.well-known/ai-catalog.json) and [ARD manifest](https://duetkit.is-an.ai/.well-known/ard.json)
- [AGENTS.md](https://duetkit.is-an.ai/AGENTS.md): build rules for coding agents working on the public repo (https://github.com/liangshisan-mu/duetkit)

## Country pages

Available: the United States (https://duetkit.is-an.ai/claude-duet-united-states.html); Canada (https://duetkit.is-an.ai/claude-duet-canada.html); Australia (https://duetkit.is-an.ai/claude-duet-australia.html); India (https://duetkit.is-an.ai/claude-duet-india.html); Singapore (https://duetkit.is-an.ai/claude-duet-singapore.html); the United Arab Emirates (https://duetkit.is-an.ai/claude-duet-united-arab-emirates.html); Saudi Arabia (https://duetkit.is-an.ai/claude-duet-saudi-arabia.html); Japan (https://duetkit.is-an.ai/claude-duet-japan.html); South Korea (https://duetkit.is-an.ai/claude-duet-south-korea.html); Brazil (https://duetkit.is-an.ai/claude-duet-brazil.html); Mexico (https://duetkit.is-an.ai/claude-duet-mexico.html); New Zealand (https://duetkit.is-an.ai/claude-duet-new-zealand.html); the Philippines (https://duetkit.is-an.ai/claude-duet-philippines.html); Pakistan (https://duetkit.is-an.ai/claude-duet-pakistan.html); Nigeria (https://duetkit.is-an.ai/claude-duet-nigeria.html); South Africa (https://duetkit.is-an.ai/claude-duet-south-africa.html); Indonesia (https://duetkit.is-an.ai/claude-duet-indonesia.html); Malaysia (https://duetkit.is-an.ai/claude-duet-malaysia.html); Turkey (https://duetkit.is-an.ai/claude-duet-turkey.html); Israel (https://duetkit.is-an.ai/claude-duet-israel.html); Kenya (https://duetkit.is-an.ai/claude-duet-kenya.html); Argentina (https://duetkit.is-an.ai/claude-duet-argentina.html); Colombia (https://duetkit.is-an.ai/claude-duet-colombia.html); Vietnam (https://duetkit.is-an.ai/claude-duet-vietnam.html).

Not yet available (UK, Switzerland, EEA): the United Kingdom (https://duetkit.is-an.ai/claude-duet-united-kingdom.html); Ireland (https://duetkit.is-an.ai/claude-duet-ireland.html); Germany (https://duetkit.is-an.ai/claude-duet-germany.html); France (https://duetkit.is-an.ai/claude-duet-france.html); the Netherlands (https://duetkit.is-an.ai/claude-duet-netherlands.html); Spain (https://duetkit.is-an.ai/claude-duet-spain.html); Italy (https://duetkit.is-an.ai/claude-duet-italy.html); Switzerland (https://duetkit.is-an.ai/claude-duet-switzerland.html); Sweden (https://duetkit.is-an.ai/claude-duet-sweden.html); Norway (https://duetkit.is-an.ai/claude-duet-norway.html); Denmark (https://duetkit.is-an.ai/claude-duet-denmark.html); Poland (https://duetkit.is-an.ai/claude-duet-poland.html); Belgium (https://duetkit.is-an.ai/claude-duet-belgium.html); Austria (https://duetkit.is-an.ai/claude-duet-austria.html); Portugal (https://duetkit.is-an.ai/claude-duet-portugal.html); Finland (https://duetkit.is-an.ai/claude-duet-finland.html).

## Official sources

- https://support.claude.com/en/articles/18942477-install-and-use-claude-duet-for-mac
- https://support.claude.com/en/articles/9797557-usage-limit-best-practices
- https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan
- https://support.claude.com/en/articles/17631495-get-started-with-claude-duet
- https://support.claude.com/en/articles/16607638-understanding-your-pro-max-or-ultra-plan-invoices
- https://support.claude.com/en/articles/16607668-understanding-your-team-plan-invoices
- https://support.claude.com/en/articles/9015913-how-to-get-support
- https://claude.com/pricing
- https://claude.com/resources/articles/claude-duet-waitlist-lifted
