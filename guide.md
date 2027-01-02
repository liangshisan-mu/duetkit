# How to set up Claude Duet (iPhone, Android, Mac & web)

> Source: https://duetkit.is-an.ai/guide.html · Unofficial Claude Duet reference · Last updated January 2, 2027 · Data checked December 31, 2026

[Home](https://duetkit.is-an.ai/) / Setup guide

Claude Duet setup guide

Six steps from zero to your first morning brief. The whole process takes about ten minutes — most of it deciding which apps you trust an agent with.

Updated January 2, 2027
Based on Anthropic's official help center and December 10 launch notes

### Check you're eligible before paying

Two things must both be true: you have a **paid Claude plan** (Pro, Max, Ultra or Team — never Free), and your plan is **billed in one of the 153 supported countries**. The UK, Switzerland and the EEA are not supported yet.

Most eligible Team workspaces have Duet on by default. Ask the owner to check the [workspace setting](https://duetkit.is-an.ai/team.html#owner-check) if it is missing. Enterprise access is in private beta.

[Check your country](https://duetkit.is-an.ai/countries.html)
[See what each plan costs](https://duetkit.is-an.ai/pricing.html)

### Get the right paid plan

For most individuals, **Claude Pro** is the cheapest way in: $20/month, or $17/month if you pay $200 for a year up front. Max ($100/mo) adds 5× usage and Fable 5.2 inside Duet; Ultra ($200/mo) adds 10× weekly usage; Team starts at $20/seat/month on annual billing.

Upgrade in Claude settings or on claude.com/pricing. Upgrades take effect immediately; Anthropic generally does not refund partial periods, so start monthly if you're unsure.

### Download the app or open it on the web

Claude Duet is a standalone app. Sign in with the same Claude account that holds your paid plan — there is no separate Duet login and no invite code.

- **Web:** go to `claude.ai/duet` in any desktop browser, including Windows.

- **iPhone / iPad:** [Claude Duet by Anthropic](https://duetkit.is-an.ai/download.html#official-apps) requires iOS 26 or iPadOS 26 or later.

- **Android:** find the [Google Play listing](https://duetkit.is-an.ai/download.html#official-apps) from Anthropic PBC. For a missing app, [check the phone and store](https://duetkit.is-an.ai/app.html#mobile-check).

- **Mac app:** requires a Mac with **Apple silicon** (M1 or later) and **macOS 26.5 or newer**. Older or Intel Macs use the web version. Sign in with Google, email or SSO — Sign in with Apple isn't supported in the Mac app, and plans are purchased on the web, not in the app.

### Connect email, calendar and the tools you actually use

Duet is only as useful as the apps it can see. Connect Gmail, Google Calendar, Drive, Slack, QuickBooks, HubSpot, Docusign, Calendly or anything else from the 15,000+ connectors in the marketplace. For a site with no connector, Duet can work in its cloud browser instead.

Know what you're granting. Connected apps give Duet context to read and draft; actions that send, pay, sign or delete should still require your approval. Start with email and calendar only, then add tools once you've watched how it behaves. On Mac, opt-in computer use stays off by default.

### Send your first task

This example reads your calendar and inbox and asks Duet to leave replies in draft. If you prefer to start with just a calendar, [try one brief in Cowork](https://duetkit.is-an.ai/vs-cowork.html#morning-brief).

Every weekday at 7:30 AM, send me a short morning brief: 1) today's meetings with who and what preparation I need, 2) anything urgent in my inbox from the last 12 hours, 3) three open loops I said I'd follow up on. Keep it under 200 words. Don't send or reply to any emails — leave drafts for me to review.

Check the first brief against the linked messages and calendar times before adding more work.

### Set boundaries, then review what it did

Duet runs while you're away, so decide up front how much freedom it gets. Approval requests cover sending messages, paying, signing documents and deleting things. You can add standing rules like "always ask me before booking anything over $50" or "never auto-send external emails".

- Add tasks in the **Tasks** tab — shared to-dos need you to mark them complete.

- Review drafts and outputs before they go out; Duet will make mistakes.

- If morning briefs drain your weekly limit, turn off check-ins, the brief, or all proactive work in Duet settings.

- Check the Usage page in Claude settings — Duet's usage is shared with Claude Chat and Claude Code.

Team & Enterprise admins

## How to turn Claude Duet on — or off — for your Team

Anthropic switched Claude Duet on for eligible Team organizations by default on **December 17, 2026**. An owner can change it at any time:

- Go to **Organization settings** and select **Products**.

- Open **Claude Duet**. Switch **Enable for your organization** on or off.

- Decide whether Duet may access members' own chats, projects, Claude Code sessions and Cowork tasks.

### Not every Team organization is switched on automatically

Organizations that have turned off network egress or turned on trusted devices do not get Claude Duet automatically. Team admins can also allow usage credits for briefs and check-ins so they keep running after a weekly limit is reached.

On Enterprise, Claude Duet is a private beta — an organization requests access through its Anthropic account team or sales. [See the full Team rollout checklist →](https://duetkit.is-an.ai/team.html)

Mac extras

## What the Mac app adds

### Voice calls

Press **Control-Command-T** to start a voice call that keeps listening for up to an hour while you use other apps. Claude may act on what it hears without you clicking Send — check standing rules first.

### Calendar & Reminders

Available in the US on Pro, Max and Ultra: Claude can read, add, change and delete Mac Calendar events and Reminders after you grant permission.

### Opt-in computer use

Off by default in beta. It can see, click and type in apps you approve, and read — not change — files in folders you add. It needs Accessibility and Screen Recording permission.

### One thing to know

If you want to control the Mac from another device, the Mac must be awake and unlocked with Duet running. Claude Duet can take screenshots even while the screen is locked — avoid leaving secrets on screen.

Usage limits

## How Claude Duet uses your quota

- **One shared pool.** Duet draws from the same limits as Claude Chat, Claude Code and other Claude features — including weekly limits and any five-hour limit that applies to your account.

- **Proactive work counts weekly, not 5-hourly.** The morning brief and check-ins count against your weekly limit.

- **Big tasks cost more.** Financial models, slide decks, Fable 5.2 and higher effort levels use more quota. [Measure your next repeat run](https://duetkit.is-an.ai/claude-duet-task-cost.html) before setting up a daily schedule.

- **When you hit the cap:** briefs and check-ins normally pause until the reset. Team admins can let them use usage credits. Routines need credits to continue past a limit. [Pause scheduled work or switch off paid usage](https://duetkit.is-an.ai/limits.html#after-credit).

- **Before upgrading.** If you see a [Duet promotional credit](https://duetkit.is-an.ai/limits.html#duet-credit), check its 24-hour limit first. Then [estimate your weekly usage pace](https://duetkit.is-an.ai/limits.html#weekly-pace) from the plan bar.

Know the edges

## What Claude Duet won't do

### Money & trading

It cannot trade securities or move money between accounts, even if you approve it. Personal Finance isn't available in Duet.

### Calls & texts

It doesn't make phone calls or send SMS — the Mac voice call is you talking to Claude, not Claude dialing out.

### Other people's accounts

It won't access someone else's account. Browser logins can be handed to you to complete.

### Perfect accuracy

It makes mistakes and can miss urgent things because it checks connected apps at intervals. Always review drafts and important outputs.

Troubleshooting

## Claude Duet isn't working? Try this

| Problem | Try this |
| --- | --- |
| Duet doesn't appear after signing in | Confirm you're on a paid plan billed in a supported country (not Free). Ask a Team owner to check Products → Claude Duet. If only your phone is blocked, check the [mobile policy](https://duetkit.is-an.ai/team.html#mobile-policy). |
| The morning brief or check-ins stopped | You may have hit your weekly limit. They resume when it resets. Routines keep running only if usage credits are on. You can turn proactive work off or on in Duet settings. |
| Mac app won't install or sign in | It needs Apple silicon and macOS 26.5+. Use the web on Intel or older Macs. Sign in with Google, email or SSO — if your account uses Sign in with Apple, use the email shown in Claude account settings. |
| A website isn't in the connector list | Ask Duet to use its cloud browser for that site. You may need to take over to complete login or checkout. |
| An action is waiting for approval | Open the approval request in Duet. Sending, paying, signing and deleting are designed to pause for your OK. You can add a standing rule for repeat actions. |
| A task seems ignored | Check the Tasks tab — shared to-dos may need you to mark them complete or give more context. |

Still stuck? Walk through the [seven-point Claude Duet troubleshooting checklist](https://duetkit.is-an.ai/troubleshoot.html).

Setup FAQ

## Claude Duet setup questions

Does Claude Duet work on Windows?
Yes, through the web at `claude.ai/duet`. Anthropic offers dedicated apps for iPhone, Android and Mac, but no native Windows app as of December 31, 2026.

Does Claude Duet work with my phone turned off?
Yes. Duet runs on a cloud computer with its own browser, so it keeps working after you close your laptop or turn off your phone. Only features that reach into your Mac's apps or folders need the Mac app awake and unlocked.

Do I need an invite code?
No. Eligible paid accounts can sign in directly. People in the UK, Switzerland and the EEA can join the separate regional waitlist. Joining does not grant immediate access. [See the regional waitlist →](https://duetkit.is-an.ai/waitlist.html#regional-waitlist)

How do I cancel or downgrade later?
Manage your plan in Claude settings. Cancelling stops future renewals and your plan stays active until the end of the period you paid for. Anthropic generally does not refund partial periods except where required by law, so avoid annual billing if you're unsure.

### On this page

- [Six setup steps](https://duetkit.is-an.ai/guide.html#main)

- [Team admin setup](https://duetkit.is-an.ai/guide.html#team)

- [Usage limits](https://duetkit.is-an.ai/guide.html#limits)

- [Country checker](https://duetkit.is-an.ai/countries.html)

- [Cost calculator](https://duetkit.is-an.ai/pricing.html)

### Before you start

You'll need a paid Claude plan and a supported billing country.

[Check my country](https://duetkit.is-an.ai/countries.html)
[Compare plan costs](https://duetkit.is-an.ai/pricing.html)

### Official help

Anthropic's own guide is the final word on setup.

[Get started with Claude Duet ↗](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)

## Not sure if it's worth $20/month?

Compare Duet with Dots, Muse and Grok Bot — or calculate the real yearly cost first.

[Open cost calculator](https://duetkit.is-an.ai/pricing.html)
[Compare agents](https://duetkit.is-an.ai/compare.html)
