# Claude Duet skills and free JSON data

> Source: https://duetkit.is-an.ai/developers.html · Unofficial Claude Duet reference · Last updated January 2, 2027 · Data checked December 31, 2026

[Home](https://duetkit.is-an.ai/) / Developers

Developer & AI agent docs

Ask Claude about a billing country, a team budget or your weekly usage. Download a skill for Claude or use the public data directly. DuetKit requires no account or API key.

[Choose a free skill](https://duetkit.is-an.ai/developers.html#skills)
[Read the JSON examples](https://duetkit.is-an.ai/developers.html#quickstart)

Agent Skills

## Three skills for Claude

Review the instructions and the sites they reference before uploading. Each ZIP contains a single SKILL.md file with no scripts.

### Billing country

“Our Team plan is billed in Malaysia. What should I ask the owner to check?”

[Preview](https://duetkit.is-an.ai/.well-known/agent-skills/duetkit-country-availability/SKILL.md)
[Download ZIP](https://duetkit.is-an.ai/downloads/duetkit-country-availability.zip)

### Team budget

“For eight Standard and two Premium seats, what do we pay up front and how much API credit can we claim each month?”

[Preview](https://duetkit.is-an.ai/.well-known/agent-skills/duetkit-pricing-calculator/SKILL.md)
[Download ZIP](https://duetkit.is-an.ai/downloads/duetkit-pricing-calculator.zip)

### Setup and limits

“Do background check-ins use my weekly allowance? How can I tell if it will last until reset?”

[Preview](https://duetkit.is-an.ai/.well-known/agent-skills/duetkit-claude-duet-guide/SKILL.md)
[Download ZIP](https://duetkit.is-an.ai/downloads/duetkit-setup-guide.zip)

### Use a ZIP in Claude

Keep the ZIP intact. Open [Plugins](https://claude.ai/plugins) in Claude, select **Add → Upload plugin** and choose one file. Check that the skill is on, then try the question on its card.

Still see **Customize**? Open **Skills → + → Create skill → Upload a skill**. If upload is missing, check file creation and your workspace settings in [Claude’s skills guide](https://support.claude.com/en/articles/12512180-use-skills-in-claude).

The setup ZIP uses the name `duetkit-setup-guide`. Only the name differs from the preview. If Claude cannot read the linked sources, check the [country list](https://duetkit.is-an.ai/countries.html), [team budget](https://duetkit.is-an.ai/team-budget.html) or [usage guide](https://duetkit.is-an.ai/limits.html) directly.

### List the skills in a terminal

With Node.js and npm, the [Skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) can preview all three names and descriptions. The `--list` flag skips installation of the skills. npm may ask to download the CLI.

```
npx skills add https://duetkit.is-an.ai --list
```

### Check the budget example

At US list prices, the monthly bill is **$450** before tax. Paying annually costs **$4,320 up front**, saving $1,080 over twelve monthly bills if the seat mix stays the same.

The annual rate is $20 per Standard seat and $100 per Premium seat per month. Multiply the monthly equivalent of $360 by 12.

[Check the 10-seat estimate](https://duetkit.is-an.ai/team-budget.html#seats=8,2)

## Quickstart

Make one `GET` request per file. Each returns `application/json`.

```
curl -s https://duetkit.is-an.ai/api/countries.json
curl -s https://duetkit.is-an.ai/api/pricing.json
```

Look up one country in Node.js 18+ or a browser:

```
const data = await (await fetch(
"https://duetkit.is-an.ai/api/countries.json"
)).json();
const uk = data.countries.find(c => c.code === "GB");
console.log(uk.status, uk.note);
```

**Versioning.** Pin the major version in the path: `/v1/countries.json` and `/v1/pricing.json` follow the same schema as their `/api/` aliases. Values can change within a version. Read `checked` to see when the data was verified.

### Authentication

**None required.** There are no accounts, API keys, tokens or OAuth flows. All endpoints are public, read-only and safe to call without credentials.

The site is a static export hosted on a CDN. Only the documented paths return data; unknown paths may fall back to the homepage HTML, so check that the response is JSON.

### Contract and discovery

- [OpenAPI 3.1 contract](https://duetkit.is-an.ai/openapi.json) — schemas, operation IDs and examples.

- [AI Catalog manifest](https://duetkit.is-an.ai/.well-known/ai-catalog.json) — every machine-readable resource.

- [Agent Skills index](https://duetkit.is-an.ai/.well-known/agent-skills/index.json) — step-by-step skills for agents.

- [llms.txt](https://duetkit.is-an.ai/llms.txt) and [agent.md](https://duetkit.is-an.ai/agent.md) — page index and quick facts.

Endpoints

## What you can call

Checked December 31, 2026 against Anthropic's Help Center and Claude pricing page.

| Method | Path | Returns |
| --- | --- | --- |
| `GET` | `/api/countries.json` | 249 countries and regions with `code`, `name`, `status` (`available` 153 · `excluded` 32 · `other` 64), `note` and an optional guide `page`. Use `status` for Duet billing, `claude_region` for the general regional policy and `personal_wallets` for shopping on Pro, Max or Ultra. [See an example](https://duetkit.is-an.ai/countries.html#compare=MY,SG) or [download the CSV](https://duetkit.is-an.ai/downloads/claude-duet-countries.csv). |
| `GET` | `/api/pricing.json` | Individual and Team prices in USD before tax, with an `includes_duet` flag. The `team.monthly_api_credits` object has its own source and review date. Enterprise has a separate pricing note and requires a private beta check. |
| `GET` | `/v1/countries.json` | Versioned alias of `/api/countries.json` — same payload, stable major-version path. |
| `GET` | `/v1/pricing.json` | Versioned alias of `/api/pricing.json`. |
| `GET` | `/openapi.json` | OpenAPI 3.1 document describing the versioned and unversioned endpoints. |
| `GET` | `/api.md` | Markdown API reference, plus `/api/llms.txt` for section-level discovery. |
| `GET` | `/.well-known/*` | AI Catalog, ARD manifest, RFC 9727 API catalog and Agent Skills index. |

### Country status values

- `available` — included with paid Claude Pro, Max, Ultra and Team plans billed in that country (153 countries).

- `excluded` — not yet available: the UK, Switzerland and the 30 EEA countries (32 total). No date announced.

- `other` — no separate billing entry (64 locations). Verify these with Anthropic before making a purchase.

Use the country on the paid plan’s invoice. A supported billing country alone cannot confirm that the organization has enabled Duet. [Check the Malaysia Team example](https://duetkit.is-an.ai/countries.html#country=MY&plan=team).

### Pricing fields

- `individual` — look up `price_monthly` and `includes_duet` per plan. Pro also has `annual_upfront` and `annual_effective_monthly`.

- `team.seats` — minimum 2, maximum 150 seats.

- `team.standard` — $25 per seat per month, or $20 per month billed annually.

- `team.premium` — $125 per seat per month, or $100 per month billed annually.

- `enterprise` — custom pricing, billed annually, private beta.

Claude Duet has no separate fee and is not included on the Free plan. Need an interactive estimate? Use the [cost calculator](https://duetkit.is-an.ai/pricing.html).

Browser agents

## WebMCP tools registered in the page

A browser with WebMCP can call these four read-only tools. The two country tools filter the full list locally. If the page has no list yet, the first query fetches the public JSON file without sending your search text.

### check_duet_country_availability

Match the two-letter code or full name. The optional `search_names` map groups extra spellings by code, so ไทย and Thailand both lead to `TH`. If a name is ambiguous, ask for the code. Read `status` first. The `available` field is `true` for listed billing countries, `false` for explicit exclusions and `null` for `other`. A missing entry needs confirmation.

For example, [Puerto Rico](https://duetkit.is-an.ai/countries.html#country=PR) is covered by the general Claude policy but has no separate Duet billing entry. Use `check_url` to open the matching result. If `found` is false, ask for a precise country or code.

### search_duet_countries

Searches the 249-country dataset with an optional status filter and result limit.

### estimate_claude_duet_cost

Compare plan costs in USD before tax. For two Standard seats billed annually, `monthly_equivalent_usd` is 40 and `annual_upfront_usd` is 480. Use the up-front amount for the payment due.

### get_claude_duet_quick_facts

Returns the key checked facts and source links for quick answers.

### Markdown twins for every page

Every indexable page has a Markdown version: replace `.html` with `.md` (for example [pricing.md](https://duetkit.is-an.ai/pricing.md) or [index.md](https://duetkit.is-an.ai/index.md)). Each HTML page advertises its twin with ` `.

## Source code and corrections

The site is open on GitHub: [github.com/liangshisan-mu/duetkit](https://github.com/liangshisan-mu/duetkit). The public repository contains the published HTML, browser scripts, JSON files and Markdown skills. The build scripts run in a separate workspace.

DuetKit is independent and not affiliated with Anthropic. If an official page disagrees with this API, the official page is correct.

## Citation

Cite the dataset and the checked date: "DuetKit, Claude Duet country availability (checked December 31, 2026), https://duetkit.is-an.ai/api/countries.json". For prices use "DuetKit, Claude Duet pricing reference (checked December 31, 2026)".

[Report a wrong price or missing country →](https://duetkit.is-an.ai/contact.html)
