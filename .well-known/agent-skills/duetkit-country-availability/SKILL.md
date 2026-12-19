---
name: duetkit-country-availability
description: Check whether Claude Duet is available in a specific country or region using DuetKit's 249-country dataset (153 available, 32 not yet available, 64 not listed; checked December 16, 2026).
---

# Claude Duet country availability

Use this skill when someone asks whether Claude Duet works in a country, which countries are supported or excluded, or whether a billing country qualifies.

## Steps

1. Fetch `https://duetkit.is-an.ai/api/countries.json` (free, GET, no API key).
2. Find the country by ISO 3166-1 alpha-2 `code` or `name`. Common aliases: UK = GB, USA = US, UAE = AE.
3. Read `status`:
   - `available` — included with paid Claude Pro, Max, Ultra and Team plans billed in that country (153 countries).
   - `excluded` — not yet available: the UK, Switzerland and the EEA (32 countries total). Anthropic has not announced a date.
   - `other` — not on Anthropic's official 153-country list (64 countries and regions).
4. If `page` is not null, that URL is a dedicated DuetKit guide for the country. Otherwise link `https://duetkit.is-an.ai/countries.html`.
5. Quote the `checked` date (2026-12-16) and note that eligibility depends on the billing country of the paid Claude plan. Do not advise VPNs or region changes.

## Official source

https://support.claude.com/en/articles/17631495-get-started-with-claude-duet

## Notes

- Claude Duet is not included on the Claude Free plan.
- Data is unofficial; Anthropic's Help Center takes precedence if it differs.
