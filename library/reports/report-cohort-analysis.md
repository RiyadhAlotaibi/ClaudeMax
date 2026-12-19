---
id: report-cohort-analysis
title: Cohort Analysis
category: reports
tags: [cohort, retention, pandas, ltv, heatmap, customers]
summary: Build monthly customer cohorts with pandas to measure repeat purchase, retention curves and cumulative revenue per customer.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cohort Analysis

**Use when:** the question is "do customers come back?", "is retention getting better?" or "what is a customer worth over 6 months?".

## Quick start
```python
import pandas as pd
o = pd.read_parquet("orders_clean.parquet")[["customer_id", "created_at", "total"]]
o["order_m"] = o.created_at.dt.to_period("M")
o["cohort"] = o.groupby("customer_id").order_m.transform("min")
o["age"] = (o.order_m - o.cohort).apply(lambda x: x.n)          # months since first order

active = o.groupby(["cohort", "age"]).customer_id.nunique().unstack(fill_value=0)
size = active[0]
retention = active.div(size, axis=0).round(3)                   # share of cohort buying in month N
revenue = o.groupby(["cohort", "age"]).total.sum().unstack(fill_value=0)
ltv = revenue.cumsum(axis=1).div(size, axis=0).round(0)        # cumulative SAR per customer

styled = (retention.iloc[:, :7].style.format("{:.0%}")
          .background_gradient(cmap="YlOrBr", axis=None))
styled.to_html("retention.html")
```

## Core moves
- Cohort by month of first order. Age 0 is always 100%.
- Read diagonally for seasonality, down a column for improvement: is month 1 retention of newer cohorts higher?
- Show at most 12 cohorts and 7 ages (0 to 6) in a report; put the full table in Excel.
- Hide cells where the cohort is too young (age not reached yet) instead of showing 0%.
- Mark cohorts smaller than 50 customers as low confidence.
- Typical benchmarks to sanity-check, not targets: fashion and beauty stores often see 15 to 30% of customers reorder within 6 months; consumables more.
- Pair retention with LTV: a cohort acquired with a heavy discount can retain worse and be worth less.
- Plot retention curves (one line per cohort) with recent cohorts in the accent colour.

## Pitfalls
- Guest checkouts with new IDs each time make retention look terrible. Match on normalised phone or email first.
- Including cancelled orders inflates activity.
- Ramadan and White Friday cohorts behave differently. Label them in the chart.

## Done when
- [ ] Customer identity deduplicated before cohorting.
- [ ] Retention heatmap and LTV table produced.
- [ ] Immature cells hidden, small cohorts flagged.
- [ ] One sentence states whether retention is improving.
