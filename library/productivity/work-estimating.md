---
id: work-estimating
title: Estimating tasks
category: productivity
tags: [estimation, planning, three-point, breakdown, risk, forecasting]
summary: Produce honest estimates by breaking work into small pieces, using three-point ranges and risk buffers, and checking against past actuals.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Estimating tasks

**Use when:** the user asks "how long will this take?", plans a week, or must quote a client.

## Quick start: break down, then range
```markdown
Task: product reviews on the store
| Piece                               | Best | Likely | Worst |
| ----------------------------------- | ---- | ------ | ----- |
| Reviews table and API               |  2h  |   3h   |  5h   |
| Review form with validation         |  1h  |   2h   |  4h   |
| Stars widget, RTL, mobile           |  1h  |   2h   |  3h   |
| Moderation in admin                 |  2h  |   3h   |  6h   |
| Tests and fixes                     |  1h  |   2h   |  4h   |
```
Three-point (PERT) per piece: `E = (Best + 4 x Likely + Worst) / 6`.
Here: 3.2 + 2.2 + 2.0 + 3.3 + 2.2 = about 13 hours.
Communicate a range: "about 13 hours of work, 2 working days, up to 3 if moderation rules get complex".

## Core moves
- Pieces must be 4 hours or less; anything bigger hides unknowns. Break it down further.
- Include the invisible work: setup, reviews, testing, deployment, writing docs, communication (often 20 to 30 percent).
- Separate effort (hours of work) from duration (calendar days). People have about 5 to 6 focused hours per day.
- Unknowns get a spike first: a time-boxed investigation of 1 to 2 hours, then re-estimate (`work-time-boxing`).
- Use history: keep estimate vs actual in the project log. If you usually take 1.4x your estimate, multiply by 1.4.
- Give estimates with assumptions written next to them ("assumes Salla API supports review webhooks").
- Re-estimate when scope changes and say so immediately.

## Pitfalls
- Single-number promises ("2 hours") for work never done before. Always give a range.
- Anchoring on the user's hoped-for date. Estimate first, then discuss scope cuts to fit a deadline.
- Padding everything secretly. State the buffer and why; hidden padding erodes trust.
- Estimating only the coding. Debugging and integration are usually the largest unknowns.

## Done when
- [ ] Work is broken into pieces of 4 hours or less.
- [ ] Each piece has best, likely and worst values.
- [ ] The total is a range with assumptions and risks listed.
- [ ] Effort and calendar duration are both stated.
