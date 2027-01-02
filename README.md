# DuetKit

Free, independent tools and guides for **Claude Duet** — Anthropic's always-on work agent.

**Live site:** <https://duetkit.is-an.ai/>

> DuetKit is an independent project. It is **not affiliated with, endorsed by, or sponsored by Anthropic**. Claude and Claude Duet are trademarks of Anthropic.

## What's on the site

- **[Billing country and plan checker](https://duetkit.is-an.ai/countries.html?utm_source=github&utm_medium=referral&utm_campaign=readme)** — search 249 countries and regions against Anthropic's official list: 153 supported, 32 not yet available (the 30 EEA countries, the UK and Switzerland).
- **[Compare Malaysia and Singapore](https://duetkit.is-an.ai/countries.html?utm_source=github&utm_medium=referral&utm_campaign=readme#compare=MY,SG)** — both are listed for Duet billing. Only Singapore is listed for Link inside Duet. Choose any two locations to compare the general Claude policy, Duet billing and personal shopping wallets.
- **[Download the country list as CSV](https://duetkit.is-an.ai/downloads/claude-duet-countries.csv)** — filter 249 billing locations in a spreadsheet, including exceptions, in-app shopping wallets, regional policy entries, official sources and a link to check each row. [Try a Malaysia Team check](https://duetkit.is-an.ai/countries.html?utm_source=github&utm_medium=referral&utm_campaign=readme#country=MY&plan=team).
- **[Cost per task calculator](https://duetkit.is-an.ai/claude-duet-task-cost.html?utm_source=github&utm_medium=referral&utm_campaign=readme)** — two routine reports moved a weekly bar from 74% to 80%. How many more fit if you save 8 points for Chat? Try the example, or enter your own weekly, promotional or paid usage readings.
- **[Weekly usage calculator](https://duetkit.is-an.ai/limits.html?utm_source=github&utm_medium=referral&utm_campaign=readme#weekly-pace)** — check the allowance left until reset and compare your pace across two readings of the same weekly bar. No account connection needed.
- **[December 2026 Duet credit](https://duetkit.is-an.ai/limits.html?utm_source=github&utm_medium=referral&utm_campaign=readme#duet-credit)** — estimate whether a $75 cap per 24 hours could leave some of a $500 weekly credit unused. The [offer terms](https://support.claude.com/en/articles/18709048-claude-duet-promotional-credit-december-offer) include a final cutoff.
- **[Find the right app](https://duetkit.is-an.ai/download.html?utm_source=github&utm_medium=referral&utm_campaign=readme#official-apps)** — get the App Store and Google Play links, [check your device](https://duetkit.is-an.ai/app.html?utm_source=github&utm_medium=referral&utm_campaign=readme#mobile-check) or [review Team mobile access](https://duetkit.is-an.ai/team.html?utm_source=github&utm_medium=referral&utm_campaign=readme#mobile-policy).
- **[Compare web and app prices](https://duetkit.is-an.ai/pricing.html?utm_source=github&utm_medium=referral&utm_campaign=readme#checkout)** — enter two or more Pro offers in one currency. Compare the full annual charge against the months you expect to use.
- **[Cost calculator](https://duetkit.is-an.ai/pricing.html?utm_source=github&utm_medium=referral&utm_campaign=readme)** — compare Pro, Max, Ultra and Team plans, monthly vs annual billing, 2–150 seats, Standard vs Premium. No invented fees.
- **[Claude Team pilot budget](https://duetkit.is-an.ai/team-budget.html?utm_source=github&utm_medium=referral&utm_campaign=readme)** — compare a seat mix with separate Pro accounts and calculate the hours needed to cover the difference. [Try the two-person example](https://duetkit.is-an.ai/team-budget.html?utm_source=github&utm_medium=referral&utm_campaign=readme#seats=2,0). Copy or print an approval request, or share just the seat counts.
- **[Monthly Team API credits](https://duetkit.is-an.ai/team-budget.html?utm_source=github&utm_medium=referral&utm_campaign=readme#api-credits)** — estimate the team's shared balance. [Try four seats of each type](https://duetkit.is-an.ai/team-budget.html?utm_source=github&utm_medium=referral&utm_campaign=readme#seats=4,4,api-credits) to see why a $100 monthly upgrade adds only $20 in API credits near the cap.
- **[Premium vs usage credits](https://duetkit.is-an.ai/claude-team-premium-vs-credits.html?utm_source=github&utm_medium=referral&utm_campaign=readme)** — compare the same work across several months, include credits still used on Premium and estimate a prorated upgrade charge.
- **[Printable seat worksheet](https://duetkit.is-an.ai/downloads/premium-seat-test.pdf)** — check how much more time a Premium seat actually saves over Standard.
- **40 country guides** plus setup, safety, limits, alternatives and comparison pages.
- **Citable statistics page** — key numbers with check dates and official sources, built for AI answers and media citations.

The checks and cost calculations run in your browser. No sign-up, no email wall, no ads.

## Preview three Agent Skills

[Read the skills and check the examples](https://duetkit.is-an.ai/developers.html?utm_source=github&utm_medium=referral&utm_campaign=readme#skills). Each folder under `skills/` contains a single Markdown file with public sources and steps for a specific question. The [website discovery index](https://duetkit.is-an.ai/.well-known/agent-skills/index.json) provides the same three files.

**Using Claude without a terminal?** [Choose an individual ZIP and see the upload steps](https://duetkit.is-an.ai/developers.html?utm_source=github&utm_medium=referral&utm_campaign=readme#skills). Review the Markdown and its links first. Each ZIP contains one skill. The setup ZIP uses the shorter name `duetkit-setup-guide` with the same instructions.

- [Billing country](skills/duetkit-country-availability/SKILL.md) — “Our Team plan is billed in Malaysia. What should I confirm with the owner?”
- [Pricing](skills/duetkit-pricing-calculator/SKILL.md) — “What is the annual prepayment for eight Standard and two Premium seats?” [Check the $4,320 example](https://duetkit.is-an.ai/team-budget.html?utm_source=github&utm_medium=referral&utm_campaign=readme#seats=8,2).
- [Setup and usage](skills/duetkit-claude-duet-guide/SKILL.md) — “Will my weekly allowance last until reset?”

With Node.js and npm, list all three before selecting one. npm may download the [Skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/commands.md). The list command does not install skills.

```sh
npx skills add liangshisan-mu/duetkit --list
```

To add only the pricing skill, review the file and choose the agents and scope in the CLI.

```sh
npx skills add liangshisan-mu/duetkit --skill duetkit-pricing-calculator
```

## Public data and agent resources

The site is built to be read by agents as well as people:

- [`llms.txt`](https://duetkit.is-an.ai/llms.txt) and [`agent.md`](https://duetkit.is-an.ai/agent.md) — entry points for LLMs.
- [`api/countries.json`](https://duetkit.is-an.ai/api/countries.json) and [`api/pricing.json`](https://duetkit.is-an.ai/api/pricing.json) — machine-readable data, described by [`openapi.json`](https://duetkit.is-an.ai/openapi.json) (OpenAPI 3.1). In the country file, `search_names` groups additional lookup spellings by code. For example, ไทย and ประเทศไทย both match `TH`. The lookup accepts English names and two-letter codes even without this field.
- `.well-known/ai-catalog.json` and `.well-known/ard.json` for discovery; every HTML page has a Markdown twin.

## Data accuracy

Prices, country counts and dates are checked only against Anthropic's official pages
([support.claude.com](https://support.claude.com/) and [claude.com/pricing](https://claude.com/pricing)).
Figures on the site are labelled with their check date (as of Dec 31, 2026).

## Tech

Static HTML + vanilla JavaScript, dual light/dark theme, no external webfonts, no third-party ads.
An idempotent build/enhance/audit pipeline keeps the SEO matrix, structured data and a five-dimension
quality gate (responsive / theme / SEO / performance / security) green on every deploy.

## License

The site content and code are provided as-is for informational use. See the live site's
[about](https://duetkit.is-an.ai/about.html) and [privacy](https://duetkit.is-an.ai/privacy.html) pages.
