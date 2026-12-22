# Claude Duet not showing up? Check these 7 things first

> Source: https://duetkit.is-an.ai/troubleshoot.html · Unofficial Claude Duet reference · Last updated December 22, 2026

[Home](https://duetkit.is-an.ai/) / Troubleshooting


 Claude Duet troubleshooting






 Most "Claude Duet is missing" reports come down to one of seven eligibility or setup checks. Work through them in order before assuming the rollout skipped you.


 
 Official-based checks 
 Verified against Anthropic's help center, December 22, 2026 







 
 
 

 

### Are you on a paid Claude plan?


 Claude Duet is included with **Claude Pro, Max, Ultra and Team**. It is **not** included on the Claude Free plan. Enterprise organizations need private beta access arranged through Anthropic.


 Not sure which plan you are on? Claude's billing settings show your active subscription; if you are on Team, also confirm you are in the right workspace.





 

### Is your paid plan billed in a supported country?


 Anthropic supports **153 countries**. It is **not yet available** for paid plans billed in the **UK, Switzerland or the EEA** (all 27 EU countries plus Iceland, Liechtenstein and Norway).


 Eligibility is based on the **billing country of your paid plan**, not the country you are currently in. A VPN does not change it.


 
 [Check your country](https://duetkit.is-an.ai/countries.html)





 

### Are you opening it in the right place, with the right account?


 Claude Duet lives at **claude.ai/duet** in a browser, and in the Claude desktop and mobile apps. There is **no separate "Claude Duet login"** and no invite code — sign in with the Claude account that holds the paid plan (Google, email or SSO, not a standalone Apple sign-in).


 If you have several Claude accounts or Team workspaces, confirm the paid one is the active account. Trying the web version at claude.ai/duet is the quickest way to check whether the problem is account-wide or app-specific.





 

### On a Team plan? Check whether an owner enabled Duet.


 For Team workspaces, an **owner** controls availability under **Organization settings → Products → Claude Duet**. Owners can choose *Enable now* or *Keep disabled*.


 Claude Duet switched on by default for Team plans on **December 17, 2026**, unless an owner opted out. Some organizations were not switched on automatically — including those that turned off network egress or turned on trusted devices. Owners can still change the setting.


 Ask your workspace owner to check the Products setting. Owners can also decide whether Duet may access members' chats, projects, Claude Code sessions and Cowork tasks.





 

### Have you hit your shared Claude usage limits?


 Claude Duet shares the same usage pool as Claude Chat and Claude Code, including the five-hour session limit and weekly limit. Background work such as the morning brief and check-ins counts toward the **weekly** limit.


 When the weekly limit is reached, briefs and check-ins pause until the limit resets. Usage data can take a few hours to refresh, so a stale usage screen may not show the latest state.


 
 [Read the usage rules](https://duetkit.is-an.ai/guide.html#limits)





 

### On a Mac? Check the app requirements.


 The Claude Duet Mac app requires a Mac with **Apple silicon** and **macOS 26.5 or newer**. Older Macs, Intel Macs and earlier macOS versions should use Claude Duet on the web at claude.ai/duet.


 If the web version works but the app does not, the issue is likely the app or device environment rather than your account eligibility.





 

### Still missing on the web with a supported paid plan?


 If you have confirmed a paid plan, a supported billing country and no active Team restriction or usage pause, and **claude.ai/duet still does not show Duet**, contact Anthropic through the official Help Center. This site is independent and cannot access or change Claude accounts.


 
 [Open the official help article](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)












 
 
 
 
 Quick diagnosis



## Match the symptom to the likely cause






 





| 
 What you see | 
 Most likely cause | 
 First check | 
 |






| 
 No mention of Duet anywhere on your account | 
 Free plan, or paid plan billed in an unsupported country | 
 Plan type + [billing-country list](https://duetkit.is-an.ai/countries.html) | 
 |


| 
 Colleagues on the same Team plan have Duet; you don't | 
 Team admin setting or wrong workspace | 
 Ask an owner to check **Products → Claude Duet** | 
 |


| 
 Duet worked earlier, now briefs or check-ins stopped | 
 Weekly usage limit reached | 
 Claude usage screen and [limits guide](https://duetkit.is-an.ai/guide.html#limits) | 
 |


| 
 Web works, Mac app does not | 
 Intel Mac or macOS older than 26.5 | 
 Use claude.ai/duet on the web | 
 |


| 
 You are in the UK, EU, Switzerland or EEA | 
 Region not supported yet | 
 Wait for Anthropic's expansion; VPN is not a fix | 
 |












 
 
 
 

## What will not fix a missing Claude Duet


 



- **A VPN.** Anthropic checks the billing country of your paid plan, not your current IP location.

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
 No. As of December 22, 2026, Claude Duet is not available for paid plans billed in the UK, Switzerland or the EEA (all 27 EU countries plus Iceland, Liechtenstein and Norway). Anthropic says it is working on expansion but has not announced a date.


 
 
 Can a VPN unlock Claude Duet? 
 No. Anthropic determines eligibility by the billing country of your paid plan, not your current location. A VPN does not change billing-country eligibility, and DuetKit does not advise on circumventing regional availability.


 
 
 Why are Claude Duet briefs or check-ins paused? 
 Claude Duet shares your plan's five-hour and weekly usage limits. Morning briefs and check-ins count toward the weekly limit; when that limit is reached, they pause until it resets. Usage figures can take a few hours to update.


 
 
 Does the Claude Duet Mac app work on Intel Macs? 
 No. The Mac app requires Apple silicon and macOS 26.5 or newer. Intel Macs and older macOS versions can use Claude Duet on the web at claude.ai/duet.


 







 
 
 
 

## Still checking eligibility?


 Start with your billing country and plan — those two answers rule most cases in or out.




 
 [Check country](https://duetkit.is-an.ai/countries.html)
 [See plan prices](https://duetkit.is-an.ai/pricing.html)
