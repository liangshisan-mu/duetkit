# Claude Duet safety and permissions: what it can do — and when it asks

> Source: https://duetkit.is-an.ai/safety.html · Unofficial Claude Duet reference · Last updated January 1, 2027 · Data checked December 31, 2026

[Home](https://duetkit.is-an.ai/) / [Guides](https://duetkit.is-an.ai/guides.html) / Safety & permissions

Claude Duet safety

Claude Duet can read connected apps, work in its own cloud computer and prepare real deliverables. Here is the permission model Anthropic describes — and a practical checklist to keep your setup boring and controlled.

Plain-English checklist
Checked against Anthropic's help center, December 31, 2026

**The short version:** Anthropic says Claude Duet is designed to ask before sending messages, paying, signing or deleting, and that it never trades securities or moves money between accounts. You still choose which apps to connect, and you should review every consequential action.

Approval boundaries

## Where Claude Duet stops and asks

Treat these as design intentions from Anthropic — not a substitute for checking what is about to happen.

### Drafting is open; sending is gated

Duet can read and draft on its own, but Anthropic says it is designed to wait for approval before sending messages. If you want extra control, write “draft only” into the routine and keep the send button for yourself.

### Paying and signing are gated

Anthropic says Duet asks before paying or signing. Avoid connecting payment, banking or signature tools to a new setup until you are comfortable with the workflow.

### Deleting is gated

Deleting files or records is also meant to require approval. Keep backups for anything important, especially if you connect cloud drives.

### Money movement is out of scope

Anthropic says Claude Duet never trades securities or moves money between accounts. It is a work agent, not a financial execution tool.

Access map

## What Claude Duet can see and use

The more apps you connect, the more context it has — and the more you have to review.

| Surface | What Duet can do | How to limit it |
| --- | --- | --- |
| **Connected apps** | Uses connectors already connected in Claude, such as Gmail, Google Calendar, Google Drive and Slack, to prepare briefs, drafts and docs. | Start with one mailbox or calendar. Disconnect any app you no longer want from Claude settings. |
| **Cloud computer** | Runs in a virtual machine with its own browser; work can continue after you close your laptop. Can produce docs, decks, dashboards and prototypes. | Do not paste passwords or secrets into tasks. Ask it to avoid forms, purchases or account changes unless you are watching. |
| **Mac app** | Anthropic says the Mac app can read folders and use apps you allow. | Grant access only to the folders you need; skip the app and use the web version if you do not want local access. |
| **Team workspace** | Owners enable or opt out under Organization settings → Products → Claude Duet. Some network or trusted-device settings need an owner check. | Read the [Team rollout checklist](https://duetkit.is-an.ai/team.html) before enabling for everyone. |

Payments

## Paying with Link and Shop Pay: approval per purchase

Anthropic's checkout wallets for Claude Duet, checked December 31, 2026.

### Every purchase asks first

Claude Duet is designed to ask before each purchase. Each approved purchase uses a **one-time card** that works once, up to the amount you approved — the merchant never gets a reusable card number.

### Where the wallets work

**Link** (Stripe's digital wallet) is available in the US, Brazil, Canada, Japan, Mexico and Singapore. **Shop Pay** (Shopify's wallet) is available in the US. Both are Pro, Max and Ultra features for now, and you connect them inside Claude Duet — not in the connectors directory.

Purchase approvals cover checkout. [Paid usage credits have separate spending controls](https://duetkit.is-an.ai/limits.html#after-credit). Link and Shop Pay are also separate from the Stripe connector for invoices. Source: Anthropic Help Center, "Get started with Claude Duet" (checked December 31, 2026).

Practical checklist

## Six ways to keep a new Duet setup controlled

### Start with one app

Connect only email and calendar for the first week. Add Drive or Slack after you see what the morning brief actually uses.

### Say “draft only” in early routines

Even though Anthropic says sending is gated, explicit wording makes your intent clear and keeps the review step visible.

### Use a low-risk account if you are experimenting

If you want to test a workflow, do not connect your primary work inbox first. Use a smaller project mailbox or a dedicated folder.

### Keep secrets out of prompts

Do not type passwords, one-time codes, card numbers or API keys into a task. Duet does not need them to draft or summarize.

### Review Team controls regularly

Team plans switched Claude Duet on by default on December 17, 2026 unless an owner opted out. Owners can review Organization settings and trusted-device rules at any time.

### Disconnect what you do not use

Connected apps can be disconnected in Claude settings at any time. Do a monthly review of connectors and routines. [Troubleshooting →](https://duetkit.is-an.ai/troubleshoot.html)

Scope note

## What this guide can and cannot tell you

This page summarizes permission details Anthropic publishes in its Claude Duet help center and product pages, checked on December 31, 2026. It is not legal, security or compliance advice, and it is not a complete reproduction of Anthropic's terms or privacy policy. For data handling, retention or enterprise requirements, read Anthropic's official documents or contact the vendor.

Official starting points: [Get started with Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) · [Claude Duet product page](https://claude.com/product/claude-duet) · [DuetKit sources & independence](https://duetkit.is-an.ai/about.html).

Quick answers

## Claude Duet safety FAQ

Can Claude Duet send email without asking me?
Anthropic says Claude Duet is designed to ask before sending messages. Keep “draft only” in your first routines and review the recipient, tone and facts before sending anything.

Does Claude Duet have access to my computer?
Claude Duet works in its own cloud computer. If you use the Mac app, it can read folders and use apps you allow. It does not automatically get access to everything on your device. [App guide →](https://duetkit.is-an.ai/app.html)

Can I disconnect an app later?
Yes. Anthropic says you can disconnect an app at any time from Claude settings. Start with the minimum and review connected apps regularly.

Can Claude Duet buy things for me?
Only with your approval per purchase. Duet supports **Link** (US, Brazil, Canada, Japan, Mexico, Singapore) and **Shop Pay** (US) on Pro, Max and Ultra plans. Each approved purchase uses a one-time card capped at the amount you approved. You connect the wallets inside Claude Duet itself.

Is Claude Duet available on the Free plan?
No. It requires a paid Pro, Max, Ultra or Team plan in a supported billing country. [Free-plan rules →](https://duetkit.is-an.ai/free.html)

## Set up with the smallest safe footprint.

Check your country first, then follow the six-step setup and connect only what you need.

[Check country](https://duetkit.is-an.ai/countries.html)
[Open setup guide](https://duetkit.is-an.ai/guide.html)
