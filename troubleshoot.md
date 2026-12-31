# Claude Duet not showing up? Check these 7 things first

> Source: https://duetkit.is-an.ai/troubleshoot.html · Unofficial Claude Duet reference · Last updated December 31, 2026

[Home](https://duetkit.is-an.ai/) / Troubleshooting

Claude Duet troubleshooting

Most "Claude Duet is missing" reports come down to one of seven eligibility or setup checks. Work through them in order before assuming the rollout skipped you.

Official-based checks
Verified against Anthropic's help center, December 31, 2026

### Are you on a paid Claude plan?

Claude Duet is included with **Claude Pro, Max, Ultra and Team**. It is **not** included on the Claude Free plan. Enterprise organizations need private beta access arranged through Anthropic.

Not sure which plan you are on? Claude's billing settings show your active subscription; if you are on Team, also confirm you are in the right workspace.

### Is your paid plan billed in a supported country?

Anthropic supports **153 countries**. It is **not yet available** for paid plans billed in the **UK, Switzerland or the EEA** (all 27 EU countries plus Iceland, Liechtenstein and Norway).

Check your plan’s **billing country** for Duet. Separately, check where you can use Claude under the [regions policy](https://www.anthropic.com/legal/supported-regions).

[Check your country](https://duetkit.is-an.ai/countries.html)

### Are you opening it in the right place, with the right account?

Open [claude.ai/duet](https://claude.ai/duet) on your computer or use the [dedicated Duet app](https://duetkit.is-an.ai/download.html#official-apps). Sign into the account and workspace that hold your plan. You can check the email against your existing receipt. No invite code is needed.

If you have several Claude accounts or Team workspaces, confirm the paid one is the active account. Trying the web version at claude.ai/duet is the quickest way to check whether the problem is account-wide or app-specific.

### On a Team plan? Check whether an owner enabled Duet.

For Team workspaces, an **owner** controls availability under **Organization settings → Products → Claude Duet**. Look for the switch called **Enable for your organization**.

Claude Duet switched on by default for Team plans on **December 17, 2026**, unless an owner opted out. Some organizations were not switched on automatically — including those that turned off network egress or turned on trusted devices. Owners can still change the setting.

If Duet opens on a computer but the same work account is blocked on a phone, ask the owner to check [Capabilities → Claude mobile apps](https://duetkit.is-an.ai/team.html#mobile-policy). The [mobile policy](https://support.claude.com/en/articles/18704443-restrict-access-to-claude-mobile-apps) also covers Claude in mobile browsers.

### Have you hit your shared Claude usage limits?

Claude Duet shares the same usage pool as Claude Chat and Claude Code, including weekly limits and any five-hour session limit. Background work such as the morning brief and check-ins counts toward the **weekly** limit.

At the limit, briefs and check-ins normally pause until the reset. Check Settings → Usage. On Team, ask whether an admin has allowed usage credits for background work.

[Check my weekly pace](https://duetkit.is-an.ai/limits.html#weekly-pace)

### On a Mac? Check the app requirements.

The Claude Duet Mac app requires a Mac with **Apple silicon** and **macOS 26.5 or newer**. Older Macs, Intel Macs and earlier macOS versions should use Claude Duet on the web at claude.ai/duet.

If the web version works but the app does not, the issue is likely the app or device environment rather than your account eligibility.

### Still missing on the web with a supported paid plan?

If you have confirmed a paid plan, a supported billing country and no active Team restriction or usage pause, and **claude.ai/duet still does not show Duet**, contact Anthropic through the official Help Center. This site is independent and cannot access or change Claude accounts.

[Open the official help article](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)

Quick diagnosis

## Match the symptom to the likely cause

| What you see | Most likely cause | First check |
| --- | --- | --- |
| No mention of Duet anywhere on your account | Free plan, or paid plan billed in an unsupported country | Plan type + [billing-country list](https://duetkit.is-an.ai/countries.html) |
| The store link opens the store home page or says the app is unavailable | Store listing or device compatibility | [Check the store and OS](https://duetkit.is-an.ai/app.html#mobile-check) before paying again |
| Duet works in my work account on a computer and is blocked on my phone | Separate mobile access policy | Ask the owner to review [Claude mobile apps](https://duetkit.is-an.ai/team.html#mobile-policy) |
| Colleagues on the same Team plan have Duet but I cannot find it | Account or workspace mismatch | Compare the active workspace with a colleague’s, then check the plan with an owner |
| Duet worked earlier, now briefs or check-ins stopped | Weekly usage limit reached | Claude usage screen and [limits guide](https://duetkit.is-an.ai/guide.html#limits) |
| Web works, Mac app does not | Intel Mac or macOS older than 26.5 | Use claude.ai/duet on the web |
| You are in the UK, EU, Switzerland or EEA | Region not supported yet | Wait for Anthropic's expansion; VPN is not a fix |

## What will not fix a missing Claude Duet

- **A VPN.** It does not change your subscription’s billing country or waive regional restrictions.

- **Looking for a waitlist or invite code.** The waitlist was lifted on December 10, 2026, and there is no invite code.

- **Assuming the Free plan includes it.** Free does not include Duet, regardless of country.

- **Paying for Max or Ultra to "unlock" an unsupported country.** The billing-country rule applies to every paid tier.

## When it is genuinely a rollout issue

If all seven checks pass — paid plan, supported billing country, right account, Team enabled, limits not reached, web access tested, and still no Duet — the remaining possibilities are an account-side rollout delay or a support issue.

Contact Anthropic's support through the official Help Center; only Anthropic can inspect or change your account. DuetKit is an independent reference site and has no access to Claude accounts.

Sources: Anthropic Help Center, "Get started with Claude Duet" (updated December 16, 2026); Claude pricing page; Claude Duet launch note (December 10, 2026).

FAQ

## Claude Duet troubleshooting FAQ

Why is Claude Duet not showing up in my Claude account?
The two most common reasons are being on the Claude Free plan and having a paid plan billed in an unsupported country. Also check whether a Team owner has enabled Duet, whether you are signed into the right account or workspace, whether you hit a usage limit, and — on Mac — whether you have Apple silicon and macOS 26.5 or newer.

Is Claude Duet available in the UK or EU yet?
No. As of December 31, 2026, Claude Duet is not available for paid plans billed in the UK, Switzerland or the EEA (all 27 EU countries plus Iceland, Liechtenstein and Norway). Anthropic says it is working on expansion but has not announced a date.

Can a VPN unlock Claude Duet?
No. A VPN cannot change the billing country of a paid plan. Claude’s general region policy also restricts use in unsupported locations.

Why are Claude Duet briefs or check-ins paused?
Background briefs and check-ins use your weekly limit. They normally pause at the cap until it resets. A Team admin can authorize usage credits for this work.

Does the Claude Duet Mac app work on Intel Macs?
No. The Mac app requires Apple silicon and macOS 26.5 or newer. Intel Macs and older macOS versions can use Claude Duet on the web at claude.ai/duet.

## Still checking eligibility?

Start with your billing country and plan — those two answers rule most cases in or out.

[Check country](https://duetkit.is-an.ai/countries.html)
[See plan prices](https://duetkit.is-an.ai/pricing.html)
