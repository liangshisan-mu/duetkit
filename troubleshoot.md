# Claude Duet not showing up? Check these 7 things first

> Source: https://duetkit.is-an.ai/troubleshoot.html · Unofficial Claude Duet reference · Last updated January 1, 2027 · Data checked December 31, 2026

[Home](https://duetkit.is-an.ai/) / Troubleshooting

Claude Duet troubleshooting

Start with the plan and [billing country](https://duetkit.is-an.ai/troubleshoot.html#billing-country) on your subscription. If both qualify, check your workspace and try the same account on the web.

Seven access checks
Verified against Anthropic's help center, December 31, 2026

### Are you on a paid Claude plan?

Claude Duet is included with **Claude Pro, Max, Ultra and Team**. It is **not** included on the Claude Free plan. Enterprise organizations need private beta access arranged through Anthropic.

Check the plan in your Claude billing settings. For Team, switch to the workspace that provides your subscription.

### Where can I find my Claude billing country?

Check the subscription you use for Duet. You only need the country. Keep your address, receipt and card details private.

**Paid on the web?** Open **Settings → Billing → Invoices** and choose **View** for your latest [Pro, Max or Ultra invoice](https://support.claude.com/en/articles/16607638-understanding-your-pro-max-or-ultra-plan-invoices). Look for the country in the billing address. An old invoice reflects your details when it was issued.

**Paid through Apple or Google Play?** Look for the subscription receipt in your app store account. If it does not show a country, ask [Claude support](https://support.claude.com/en/articles/9015913-how-to-get-support) to confirm which country applies to the plan.

**Using a Team workspace?** Ask an owner to confirm the country on the [organization’s invoice](https://support.claude.com/en/articles/16607668-understanding-your-team-plan-invoices) under **Organization settings → Billing → Invoices**. A personal subscription can have a different country.

Duet supports 153 billing countries. Plans billed in the UK, Switzerland or the EEA are still waiting for access. The [general Claude policy](https://www.anthropic.com/legal/supported-regions) also applies where you use the service.

[Check my billing country](https://duetkit.is-an.ai/countries.html)
[Regional waitlist](https://duetkit.is-an.ai/waitlist.html#regional-waitlist)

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

If the same paid account fails on both the web and the app, note the exact message and the checks you completed. In Claude, open your profile menu and choose **Help → Get help**. For a Team-wide issue, ask your workspace owner to contact support.

[How to reach Claude support](https://support.claude.com/en/articles/9015913-how-to-get-support)

Quick diagnosis

## Match the symptom to the likely cause

| What you see | Possible cause | First check |
| --- | --- | --- |
| No mention of Duet anywhere on your account | Free plan, or paid plan billed in an unsupported country | Plan type + [billing-country list](https://duetkit.is-an.ai/countries.html) |
| The store link opens the store home page or says the app is unavailable | Store listing or device compatibility | [Check the store and OS](https://duetkit.is-an.ai/app.html#mobile-check) before paying again |
| Duet works in my work account on a computer and is blocked on my phone | Separate mobile access policy | Ask the owner to review [Claude mobile apps](https://duetkit.is-an.ai/team.html#mobile-policy) |
| Colleagues on the same Team plan have Duet but I cannot find it | Account or workspace mismatch | Compare the active workspace with a colleague’s, then check the plan with an owner |
| Duet worked earlier, now briefs or check-ins stopped | Weekly usage limit reached | Claude usage screen and [limits guide](https://duetkit.is-an.ai/guide.html#limits) |
| Web works, Mac app does not | Intel Mac or macOS older than 26.5 | Use claude.ai/duet on the web |
| Your plan is billed in the UK, Switzerland or the EEA | Duet does not yet support that billing country | Check the [regional waitlist](https://duetkit.is-an.ai/waitlist.html#regional-waitlist) before paying for an upgrade |

## What will not fix a missing Claude Duet

- **A VPN.** It does not change your subscription’s billing country or waive regional restrictions.

- **Buying an invite code.** Eligible accounts can sign in directly. Joining the regional waitlist does not activate Duet.

- **Assuming the Free plan includes it.** Free does not include Duet, regardless of country.

- **Paying for Max or Ultra to "unlock" an unsupported country.** The billing-country rule applies to every paid tier.

## What to tell support

If your plan and country qualify but access is missing, here is a message you can adapt.

I use [plan] billed in [country]. I signed in to the same workspace on [device] and at claude.ai/duet. On the web I see [message]. In the app I see [message]. Can you confirm whether this subscription has access?

Remove any personal details from the messages. Only Anthropic can check the account. See [Duet access requirements](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) and [support options](https://support.claude.com/en/articles/9015913-how-to-get-support).

FAQ

## Claude Duet troubleshooting FAQ

Why is Claude Duet not showing up in my Claude account?
Check the active account, plan and billing country. Free does not include Duet. For Team, confirm the workspace has Duet enabled. If it works on the web but fails on one device, check the app requirements and any workspace mobile restrictions.

My country is supported. Why do I still see a waitlist?
Check the billing country of the active subscription, which can differ from where you live. A Team workspace also has its own Duet setting. If the plan qualifies and you still see the message on the web, ask support to check the account. [Find the right invoice →](https://duetkit.is-an.ai/troubleshoot.html#billing-country)

Is Claude Duet available in the UK or EU yet?
No. As of December 31, 2026, Claude Duet is not available for paid plans billed in the UK, Switzerland or the EEA (all 27 EU countries plus Iceland, Liechtenstein and Norway). Anthropic says it is working on expansion but has not announced a date.

Can a VPN unlock Claude Duet?
No. A VPN cannot change the billing country of a paid plan. Claude’s general region policy also restricts use in unsupported locations.

Why are Claude Duet briefs or check-ins paused?
Background briefs and check-ins use your weekly limit. They normally pause at the cap until it resets. A Team admin can authorize usage credits for this work.

Does the Claude Duet Mac app work on Intel Macs?
No. The Mac app requires Apple silicon and macOS 26.5 or newer. Intel Macs and older macOS versions can use Claude Duet on the web at claude.ai/duet.

## Still checking eligibility?

Use the country on your subscription and select your plan to see the next step.

[Check country](https://duetkit.is-an.ai/countries.html)
[See plan prices](https://duetkit.is-an.ai/pricing.html)
