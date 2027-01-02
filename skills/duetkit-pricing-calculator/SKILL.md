---
name: duetkit-pricing-calculator
description: Estimate Claude subscriptions and Team seat costs. Compare Pro web and app prices, check Duet plan requirements or calculate annual prepayments and shared monthly API credits for mixed Standard and Premium seats.
---

# Estimate a Claude subscription or Team budget

Use this for subscription comparisons or an estimate of what a team would pay monthly and up front.

## Inputs and sources

- Read [the current pricing file](https://duetkit.is-an.ai/api/pricing.json) once. Use its `checked` date, currency and exclusions. It is a public GET with no query parameters. Do the calculation locally. Do not send the team’s details or ask for credentials.
- For a local Pro web or app comparison, use actual checkout totals in one currency and the same tax treatment. Do not assume an exchange rate or an app price. The user can enter prices privately in the [checkout calculator](https://duetkit.is-an.ai/pricing.html#checkout). Compare the full annual charge with the monthly price times the months needed, up to 12.
- Ask for the plan and number of each seat type if they are missing. For Team, both counts must be whole and nonnegative, and their sum must be within `team.seats.min` and `team.seats.max`. Do not silently raise the seat count or assume every seat is Premium.
- Use [Anthropic pricing](https://claude.com/pricing) if the file cannot be read or conflicts with a newer official price. State that the example uses US list prices before tax. Currency and taxes can vary by region.

## Calculation

1. For an individual, look up the plan in `individual`. Only quote an annual prepayment if `annual_available` is true. Use `annual_upfront`, never a rounded monthly equivalent times twelve.
2. For Team, sum each count times its `monthly_per_seat` for the monthly bill. Sum each count times its `annual_per_seat` for the monthly equivalent under annual billing. Multiply that equivalent by twelve for cash due up front. Compare it with twelve monthly bills at the same seat mix.
3. Label subscription estimates separately from taxes, credits, additional usage and mid-cycle adjustments. Enterprise has its own `note` and no universal Duet eligibility flag. Check private beta access with the account team.
4. If the question is about using Duet, confirm the [billing country and plan conditions](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet). Free excludes Duet. Team also requires an enabled organization. Duet has no separate subscription fee on eligible plans.
5. Return the assumptions, monthly bill, cash due for annual billing, yearly difference, data date and official source. If a manager needs a shareable approval request, the [budget tool](https://duetkit.is-an.ai/team-budget.html) can generate one without an account.

## Monthly Team API credits

For Claude Platform questions, use `team.monthly_api_credits` and its own `checked` date. Multiply the Standard and Premium counts at deposit by `standard_usd` and `premium_usd` respectively. Add the two amounts and cap the sum at `cap_usd` for the entire Team. Compare two capped totals for a seat change. The grant is monthly even on an annual plan. Never subtract it from the bill or count it toward Duet usage. An eligible owner must claim it. If the field is missing, consult [Anthropic’s credit rules](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans) before quoting an amount.

## Worked example

At US list prices checked on December 31, 2026, eight Standard and two Premium seats cost $450 per month, or $4,320 paid annually up front. Twelve monthly bills would total $5,400. The difference is $1,080 at an unchanged seat mix. Under the credit terms checked on 2027-01-02, this mix can receive $360 each month for eligible API work. [Reproduce the example](https://duetkit.is-an.ai/team-budget.html?example=skill-pricing#seats=8,2). Recalculate from the latest file before reusing these figures.

DuetKit is independent of Anthropic.
