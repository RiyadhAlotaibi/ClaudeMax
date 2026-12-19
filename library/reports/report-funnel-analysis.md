---
id: report-funnel-analysis
title: Funnel Analysis
category: reports
tags: [funnel, conversion, ga4, ecommerce, dropoff]
summary: Measure the store funnel from visit to purchase, find the biggest drop-off and size the revenue gain from fixing it.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Funnel Analysis

**Use when:** conversion is low and the team needs to know which step loses the most buyers.

## Quick start
From GA4 export or event table with `session_id, event_name, ts`:
```python
import pandas as pd
ev = pd.read_parquet("events.parquet")
steps = ["session_start", "view_item", "add_to_cart", "begin_checkout", "add_payment_info", "purchase"]
reached = {s: ev.loc[ev.event_name == s, "session_id"].nunique() for s in steps}
f = pd.DataFrame({"step": steps, "sessions": [reached[s] for s in steps]})
f["step_conv"] = (f.sessions / f.sessions.shift(1)).round(3)
f["from_start"] = (f.sessions / f.sessions.iloc[0]).round(4)
f["lost"] = f.sessions.shift(1) - f.sessions
print(f)

aov, worst = 180.0, f.iloc[1:].sort_values("step_conv").iloc[0]
gain = f.sessions.iloc[0] * f.from_start.iloc[-1] / worst.step_conv * (worst.step_conv + 0.05) - f.sessions.iloc[-1]
print(f"+5 pp at '{worst.step}' gives about {gain:.0f} extra orders, SAR {gain*aov:,.0f}")
```
A strict funnel requires order: keep sessions where each step's first timestamp is after the previous one.

## Core moves
- Use sessions or users consistently; never mix in one funnel.
- Reference ranges for fashion and beauty stores, for orientation only: view to cart 6 to 12%, cart to checkout 40 to 60%, checkout to purchase 35 to 55%, overall 1 to 3%.
- Split every funnel by device (mobile is usually 80%+ of Saudi traffic), by source, and by new vs returning.
- Checkout drop-off checklist: forced account creation, surprise shipping fees, missing Mada or Apple Pay, no Tabby or Tamara, slow OTP, national address field confusion.
- Size the opportunity in SAR so the fix gets prioritised.
- Draw as horizontal bars with step conversion % labels, steps in order (not sorted).

## Pitfalls
- Missing events (purchase fired only on thank-you page reloads) break the funnel. Validate counts against real orders: GA4 purchases should be within 5 to 10% of store orders.
- Comparing funnels across periods with a tracking change in between.
- Averages across devices hide a broken mobile checkout.

## Done when
- [ ] Event counts validated against store orders.
- [ ] Step and overall conversion shown by device.
- [ ] Biggest drop-off named with a SAR estimate.
- [ ] Next experiment proposed for that step.
