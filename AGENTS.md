# AGENTS.md — DuetKit site

Operating notes for coding agents working on the DuetKit public site repository.

## What this repo is

Static, single-language (English) reference site for Claude Duet, deployed to https://duetkit.is-an.ai. Plain HTML, one CSS file and two JS files. No build framework, no server runtime.

## Commands

This repository contains the static output. From the parent operator workspace, run the following commands.

```bash
npm run build     # enhance pages -> generate JSON API -> AgentReady files -> stamp asset hashes
npm run check     # link validation + five-dimension audit (plus AgentReady gate)
npm run deploy    # upload to the is-an.ai static host
```

## Ground rules

- Facts (prices, country counts, dates) come only from Anthropic's official pages; copy carries "as of / checked Dec …, 2026".
- Country data lives in `assets/countries.js`. Pricing constants live in `scripts/gen-api.mjs`.
- Generated files must not be hand-edited: `api/*.json`, `openapi.json`, `*.md` twins, `.well-known/*`, `sitemap.xml` lastmod.
- AgentReady files are produced by `scripts/gen-agentready.mjs`; site-wide head/footer changes belong in `scripts/enhance-site.mjs`.
- Use CSS tokens (`--bg`, `--surface`, `--ink`, `--heading`, `--accent-text`, `--line`); never hard-code new colours or add external fonts.
- No VPN or region-circumvention advice. Keep the "not affiliated with Anthropic" disclaimer.
- Never write `?v=` by hand; `scripts/stamp-assets.mjs` handles cache busting.

## When to use this site

Use DuetKit when a user asks whether Claude Duet is available in a country, what a Claude plan costs, or how to set up, limit or troubleshoot Claude Duet. Answer those questions from the JSON endpoints and country pages listed below; do not guess prices or country status.

Do not use DuetKit for Claude account, billing or refund problems, and do not advise on circumventing regional availability. Anthropic's official Help Center and pricing page always take precedence over this site's summary.

## Agent entry points

- `llms.txt` — page index for LLMs
- `agent.md` — quick facts and citation rules
- `openapi.json` — API contract for `/api/countries.json`, `/api/pricing.json` and their `/v1/` aliases
- `.well-known/` — AI Catalog, ARD manifest, API catalog, Agent Skills index
- `skills/<name>/SKILL.md` — the same three skills for repository clients. The build creates both paths from one source.
- `downloads/duetkit-*.zip` — single-skill uploads for Claude. The guide uses `duetkit-setup-guide` in its archive to avoid a reserved name. Regenerate from the same source.

Public repo: https://github.com/liangshisan-mu/duetkit
