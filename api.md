# DuetKit public API

> Free, read-only JSON API for Claude Duet country availability and plan pricing. Unofficial and not affiliated with Anthropic. Last updated December 31, 2026.

## Base URL

`https://duetkit.is-an.ai`

## Authentication

None. Both data files are public JSON resources that can be read with a single `GET` per file.

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/countries.json` | Availability of Claude Duet for 249 countries and regions: 249 total, 153 available, 32 not yet available, 64 not listed. |
| GET | `/api/pricing.json` | Claude plan prices in USD excluding tax (Free, Pro, Max, Ultra, Team Standard, Team Premium, Enterprise) with Duet eligibility flags for individual and Team plans. Enterprise has a separate note. |
| GET | `/openapi.json` | OpenAPI 3.1 contract describing both endpoints and their schemas. |
| GET | `/api.md` | This Markdown reference. |
| GET | `/.well-known/ai-catalog.json` | AI Catalog / ARD manifest listing every machine-readable resource. |
| GET | `/.well-known/agent-skills/index.json` | Agent Skills Discovery index with step-by-step skills. |

## Quickstart

```bash
curl -s https://duetkit.is-an.ai/api/countries.json
curl -s https://duetkit.is-an.ai/api/pricing.json
```

Find one country (Node.js 18+):

```js
const res = await fetch("https://duetkit.is-an.ai/api/countries.json");
const data = await res.json();
const uk = data.countries.find((c) => c.code === "GB");
console.log(uk.status, uk.note);
```

## Country status values

| status | Meaning | Count |
|---|---|---|
| `available` | Included with paid Claude Pro, Max, Ultra and Team plans billed in that country. | 153 |
| `excluded` | Not yet available: the UK, Switzerland and the EEA. No date announced; a regional waitlist is open at claude.com/product/claude-duet. | 32 |
| `other` | No separate Duet billing entry. Confirm eligibility with Anthropic. | 64 |

Each country object has `code`, `name`, `status`, `note` and `page` (a dedicated guide URL or `null`).

## Pricing reference

- Claude Duet has no separate fee; it is included with paid plans in supported countries and not on the Free plan.
- Pro $20/month (or $200/year up front, about $16.67/month), Max $100/month, Ultra $200/month.
- Team (2–150 seats) costs $25 per Standard seat or $125 per Premium seat each month. Annual billing is $20 or $100 per seat per month respectively, paid up front at $240 or $1,200 per seat for the year.
- `team.monthly_api_credits` describes a separate monthly grant for eligible Claude Platform usage. Use the seats at deposit. Take the lesser of `cap_usd` and the sum of each seat count times its corresponding `standard_usd` or `premium_usd`. The grant never reduces the seat bill. [Official terms](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans) checked 2027-01-02.
- Prices are USD and exclude tax; checked 2026-12-31 against https://claude.com/pricing.

## Errors

The host is a static object store. Only the documented paths return data; unknown paths may fall back to the homepage HTML instead of a 404, so always check the response `Content-Type` or parse the expected JSON fields.

## For AI agents

- Preview the three Agent Skills or download individual ZIPs for Claude: https://duetkit.is-an.ai/developers.html#skills
- List them without installing any skills: `npx skills add https://duetkit.is-an.ai --list`
- Agent quick reference: https://duetkit.is-an.ai/agent.md
- Page index: https://duetkit.is-an.ai/llms.txt
- Developer guide: https://duetkit.is-an.ai/developers.html
- For a matched WebMCP lookup, `available` is true for a supported billing country, false for an explicit exclusion and null for `other`. Quote the result from `check_url` and keep general region rules separate.
- WebMCP browser tools: `check_duet_country_availability`, `search_duet_countries`, `estimate_claude_duet_cost`, `get_claude_duet_quick_facts` (registered by `assets/main.js` via `document.modelContext.registerTool`).

## Source

Public repository: https://github.com/liangshisan-mu/duetkit · Issues: https://github.com/liangshisan-mu/duetkit/issues
