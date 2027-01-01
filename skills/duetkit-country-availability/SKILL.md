---
name: duetkit-country-availability
description: Check a Claude Duet billing country and plan. Use when Duet is missing, a Team workspace has a different billing address, or someone needs to compare regional access and shopping wallets.
---

# Check a Claude Duet billing country

Use this when someone asks whether they can use Claude Duet, or why it is missing from an otherwise eligible plan.

## Answer the access question

1. Ask for the **billing country of the active subscription**. To [find it](https://duetkit.is-an.ai/troubleshoot.html#billing-country), check the web invoice or app store receipt. On Team, ask an owner for the country on the organization’s invoice. If unclear, refer the user to [Claude support](https://support.claude.com/en/articles/9015913-how-to-get-support). Never request a document, full address, login or card details. Never infer the billing country from location or language.
2. Read [the public country file](https://duetkit.is-an.ai/api/countries.json) once. It takes no query parameters or credentials. Match an exact `code` or unambiguous `name`. For a local spelling, look for an exact match in the optional `search_names` map keyed by country code (for example, ไทย → TH). Common aliases include UK → GB, USA → US and UAE → AE. If “Congo” or another name is ambiguous, ask which country the user means.
3. Read the row’s `note` before returning a result. Include any regional exceptions. Use `checked` from the downloaded file for the date. If the file fails, use the [official access guide](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) and explain any uncertainty.
   - `available` means the billing location is supported. Check the plan separately.
   - `excluded` means Duet is not yet available there. The [regional waitlist](https://duetkit.is-an.ai/waitlist.html#regional-waitlist) is for people in the UK, Switzerland and the EEA. Joining it does not unlock access. Do not promise an opening date.
   - `other` means the location does not appear on the published list. Do not label it as a confirmed future launch.
4. For a supported billing location, distinguish Pro, Max and Ultra from Free, which does not include Duet. On Team, confirm whether the organization has Duet turned on. Most eligible teams have it on by default, but an owner can disable it. Enterprise requires private beta access.
5. Give a short conclusion, one next step and the official source. For a self-check, use the row’s `page` if present or the [country checker](https://duetkit.is-an.ai/countries.html). Never advise bypassing regional restrictions.

## Location and shopping questions

For travel or a cross-border team, check [the regional policy](https://www.anthropic.com/legal/supported-regions) for the user’s physical location and organization. Read the separate `claude_region` field. A territory without its own entry may still be covered. A paid plan alone cannot settle this question.

For in-app shopping on Pro, Max or Ultra, read `personal_wallets` and verify [Link](https://support.claude.com/en/articles/17666484-how-to-use-link-by-stripe-with-claude-duet) or [Shop Pay](https://support.claude.com/en/articles/17666489-how-to-use-shop-pay-with-claude-duet). An empty list means neither wallet is listed. These are separate from paying for a subscription. [Compare Malaysia and Singapore](https://duetkit.is-an.ai/countries.html#compare=MY,SG).

## Example

A Team customer billed in Malaysia with unknown admin settings has a supported billing country. Ask the owner to check whether Duet is enabled before recommending any purchase. [Inspect that example](https://duetkit.is-an.ai/countries.html?example=skill-country#country=MY&plan=team).

DuetKit is independent of Anthropic. The official guide takes precedence if the two sources disagree.
