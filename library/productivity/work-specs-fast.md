---
id: work-specs-fast
title: Writing specs fast
category: productivity
tags: [spec, requirements, acceptance-criteria, one-pager, planning]
summary: Turn a rough request into a one-page spec with goal, scope, non-goals, acceptance criteria and open questions in under 20 minutes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Writing specs fast

**Use when:** before building anything that takes more than half a day, or when a request is vague ("add a loyalty program").

## Quick start: template (`docs/specs/loyalty-points.md`)
```markdown
# Loyalty points
Owner: Sara   Date: 2026-12-19   Status: draft

## Goal
Repeat customers earn points on orders and redeem them at checkout, to raise repeat purchases.
Success metric: repeat-purchase rate from 18% to 25% within 3 months.

## Users and main flow
1. Customer places an order -> earns 1 point per 10 SAR (after delivery).
2. Customer sees balance on the account page.
3. At checkout, customer applies points: 100 points = 10 SAR off, max 30% of the order.

## Scope
- Earn on delivered orders, redeem at checkout, balance page, admin adjust.
## Non-goals (this version)
- Tiers, expiry, referral points, POS integration.

## Acceptance criteria
- [ ] Delivered order of 250 SAR adds 25 points within 5 minutes.
- [ ] Cancelled or refunded orders remove the points they earned.
- [ ] Redeeming 300 points on a 200 SAR order applies a 30 SAR discount and shows it on the invoice.
- [ ] Points cannot go below 0; concurrent redemptions are rejected.

## Data and integrations
points_ledger(id, customer_id, order_id, delta, reason, created_at); order webhooks: delivered, refunded.

## Risks and open questions
- Do points count VAT? (ask finance)
- Arabic copy for the balance widget?
```

## Core moves
- Write the goal and success metric first; if they cannot be written, the work is not ready.
- Non-goals are as important as scope: they stop creep. List at least three.
- Acceptance criteria are testable with numbers and examples, not adjectives ("fast", "nice").
- Use concrete examples for every rule (the 300 points on 200 SAR case above). Examples catch ambiguity.
- Open questions go to the user in one batch, each with a suggested default so work can continue.
- Keep it to one page; link details (designs, API docs) instead of pasting them.
- Get a "yes" on the spec before building; update the Status line (draft, agreed, done).

## Pitfalls
- Describing the solution in detail (tables, components) before agreeing on behavior. Behavior first.
- Specs that never get updated when decisions change. Edit the spec, then the code.
- Hidden assumptions about money, time zones or languages. State them (currency SAR, time zone Asia/Riyadh, Arabic and English).

## Done when
- [ ] Goal, metric, scope, non-goals and acceptance criteria are written.
- [ ] Every rule has at least one worked example.
- [ ] Open questions were sent to the user with defaults.
- [ ] The user approved the spec.
