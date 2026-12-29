# DuetKit

Free, independent tools and guides for **Claude Duet** — Anthropic's always-on work agent.

**Live site:** <https://duetkit.is-an.ai/>

> DuetKit is an independent project. It is **not affiliated with, endorsed by, or sponsored by Anthropic**. Claude and Claude Duet are trademarks of Anthropic.

## What's on the site

- **[Billing country and plan checker](https://duetkit.is-an.ai/countries.html?utm_source=github&utm_medium=referral&utm_campaign=readme)** — search 249 countries and regions against Anthropic's official list: 153 supported, 32 not yet available (the 30 EEA countries, the UK and Switzerland).
- **[Download the country list as CSV](https://duetkit.is-an.ai/downloads/claude-duet-countries.csv)** — filter 249 billing locations in a spreadsheet, including exceptions and a link to check each row. [Try a Malaysia Team check](https://duetkit.is-an.ai/countries.html?utm_source=github&utm_medium=referral&utm_campaign=readme#country=MY&plan=team).
- **[Weekly usage calculator](https://duetkit.is-an.ai/limits.html?utm_source=github&utm_medium=referral&utm_campaign=readme#weekly-pace)** — check the allowance left until reset and compare your pace across two readings of the same weekly bar. No account connection needed.
- **[Cost calculator](https://duetkit.is-an.ai/pricing.html?utm_source=github&utm_medium=referral&utm_campaign=readme)** — compare Pro, Max, Ultra and Team plans, monthly vs annual billing, 2–150 seats, Standard vs Premium. No invented fees.
- **[Claude Team pilot budget](https://duetkit.is-an.ai/team-budget.html?utm_source=github&utm_medium=referral&utm_campaign=readme)** — compare a seat mix with separate Pro accounts and calculate the hours needed to cover the difference. [Try the two-person example](https://duetkit.is-an.ai/team-budget.html?utm_source=github&utm_medium=referral&utm_campaign=readme#seats=2,0). Copy or print an approval request, or share just the seat counts.
- **[Premium vs usage credits](https://duetkit.is-an.ai/claude-team-premium-vs-credits.html?utm_source=github&utm_medium=referral&utm_campaign=readme)** — compare the same work across several months, include credits still used on Premium and estimate a prorated upgrade charge.
- **[Printable seat worksheet](https://duetkit.is-an.ai/downloads/premium-seat-test.pdf)** — check how much more time a Premium seat actually saves over Standard.
- **40 country guides** plus setup, safety, limits, alternatives and comparison pages.
- **Citable statistics page** — key numbers with check dates and official sources, built for AI answers and media citations.

The checks and cost calculations run in your browser. No sign-up, no email wall, no ads.

## Agent / LLM friendly

The site is built to be read by agents as well as people:

- [`llms.txt`](https://duetkit.is-an.ai/llms.txt) and [`agent.md`](https://duetkit.is-an.ai/agent.md) — entry points for LLMs.
- [`api/countries.json`](https://duetkit.is-an.ai/api/countries.json) and [`api/pricing.json`](https://duetkit.is-an.ai/api/pricing.json) — machine-readable data, described by [`openapi.json`](https://duetkit.is-an.ai/openapi.json) (OpenAPI 3.1).
- `.well-known/ai-catalog.json` and `.well-known/ard.json` for discovery; every HTML page has a Markdown twin.

## Data accuracy

Prices, country counts and dates are checked only against Anthropic's official pages
([support.claude.com](https://support.claude.com/) and [claude.com/pricing](https://claude.com/pricing)).
Figures on the site are labelled with their check date (as of Dec 29, 2026).

## Tech

Static HTML + vanilla JavaScript, dual light/dark theme, no external webfonts, no third-party ads.
An idempotent build/enhance/audit pipeline keeps the SEO matrix, structured data and a five-dimension
quality gate (responsive / theme / SEO / performance / security) green on every deploy.

## License

The site content and code are provided as-is for informational use. See the live site's
[about](https://duetkit.is-an.ai/about.html) and [privacy](https://duetkit.is-an.ai/privacy.html) pages.