# DuetKit API for developers and AI agents

> Source: https://duetkit.is-an.ai/developers.html · Unofficial Claude Duet reference · Last updated December 24, 2026

[Home](https://duetkit.is-an.ai/) / Developers

 Developer & AI agent docs



 Two free, read-only JSON endpoints for Claude Duet country availability and plan pricing — no API key, no sign-up, no rate-limit gate. Built so a script or an AI agent can answer "does Duet work here, and what does it cost?" in one request.

## Quickstart

 Everything is a plain `GET` returning `application/json`. The base URL is `https://duetkit.is-an.ai`.

```
curl -s https://duetkit.is-an.ai/api/countries.json curl -s https://duetkit.is-an.ai/api/pricing.json
```

 Look up one country in Node.js 18+ or a browser:

```
const data = await (await fetch( "https://duetkit.is-an.ai/api/countries.json" )).json(); const uk = data.countries.find(c => c.code === "GB"); console.log(uk.status, uk.note);
```

 **Versioning.** Pin the major version in the path: `/v1/countries.json` and `/v1/pricing.json` serve the same immutable JSON as the unversioned `/api/*` aliases. A breaking change would ship under `/v2/`; the `checked` field inside each payload carries the data date.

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

 Checked December 24, 2026 against Anthropic's Help Center and Claude pricing page.

|
 Method |
 Path |
 Returns |
 |

|
 `GET` |
 `/api/countries.json` |
 249 countries and regions with `code`, `name`, `status` (`available` 153 · `excluded` 32 · `other` 64), `note` and an optional guide `page`. |
 |

|
 `GET` |
 `/api/pricing.json` |
 Claude Free, Pro, Max, Ultra, Team Standard/Premium and Enterprise prices in USD excluding tax, each with `includes_duet`. |
 |

|
 `GET` |
 `/v1/countries.json` |
 Versioned alias of `/api/countries.json` — same payload, stable major-version path. |
 |

|
 `GET` |
 `/v1/pricing.json` |
 Versioned alias of `/api/pricing.json`. |
 |

|
 `GET` |
 `/openapi.json` |
 OpenAPI 3.1 document describing the versioned and unversioned endpoints. |
 |

|
 `GET` |
 `/api.md` |
 Markdown API reference, plus `/api/llms.txt` for section-level discovery. |
 |

|
 `GET` |
 `/.well-known/*` |
 AI Catalog, ARD manifest, RFC 9727 API catalog and Agent Skills index. |
 |

### Country status values

- `available` — included with paid Claude Pro, Max, Ultra and Team plans billed in that country (153 countries).

- `excluded` — not yet available: the UK, Switzerland and the 30 EEA countries (32 total). No date announced.

- `other` — not on Anthropic's official 153-country list (64 countries and regions).

 Eligibility follows the billing country of the paid Claude plan. DuetKit does not advise on circumventing regional availability.

### Pricing fields

- `individual` — `price_monthly`, `annual_upfront`, `annual_effective_monthly`, `includes_duet`.

- `team.seats` — minimum 2, maximum 150 seats.

- `team.standard` — $25/seat/month monthly, $20 annual.

- `team.premium` — $125/seat/month monthly, $100 annual.

- `enterprise` — custom pricing, billed annually, private beta.

 Claude Duet has no separate fee and is not included on the Free plan. Need an interactive estimate? Use the [cost calculator](https://duetkit.is-an.ai/pricing.html).

 Browser agents

## WebMCP tools registered in the page

 When a browser supports WebMCP, the shared `main.js` script exposes four read-only tools through `document.modelContext.registerTool`.

### check_duet_country_availability

 Accepts a country name or ISO code and returns availability status, note and source.

### search_duet_countries

 Searches the 249-country dataset with an optional status filter and result limit.

### estimate_claude_duet_cost

 Estimates monthly or annual cost for Free, Pro, Max, Ultra, Team Standard or Team Premium, including seat totals.

### get_claude_duet_quick_facts

 Returns the key checked facts and source links for quick answers.

### Markdown twins for every page

 Every indexable page has a Markdown version: replace `.html` with `.md` (for example [pricing.md](https://duetkit.is-an.ai/pricing.md) or [index.md](https://duetkit.is-an.ai/index.md)). Each HTML page advertises its twin with ` `.

## Source code and corrections

 The site is open on GitHub: [github.com/liangshisan-mu/duetkit](https://github.com/liangshisan-mu/duetkit). It includes `AGENTS.md` with build rules for coding agents, plus the generator scripts that produce the JSON endpoints and the AgentReady files.

 DuetKit is independent and not affiliated with Anthropic. If an official page disagrees with this API, the official page is correct.

## Citation

 Cite the dataset and the checked date: "DuetKit, Claude Duet country availability (checked December 24, 2026), https://duetkit.is-an.ai/api/countries.json". For prices use "DuetKit, Claude Duet pricing reference (checked December 24, 2026)".

 [Report a wrong price or missing country →](https://duetkit.is-an.ai/contact.html)
