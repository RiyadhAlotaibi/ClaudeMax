---
id: report-monthly-business
title: Monthly Business Report
category: reports
tags: [monthly, business, management, p-and-l, kpi, template]
summary: Produce a repeatable monthly business report covering results, P and L summary, customers, operations, risks and next month plan.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Monthly Business Report

**Use when:** an owner or management team wants one consistent document each month that shows how the business is doing.

## Quick start
Fixed structure, same order every month, 4 to 6 pages:
```text
1. Executive summary          (see report-executive-summary)
2. KPI cards                  Revenue, gross margin %, orders, new customers, CAC, cash in bank
3. P&L summary                Revenue, COGS, gross profit, marketing, salaries, other opex, net profit
4. Customers                  New vs returning, repeat rate, top complaints, review rating
5. Operations                 Fulfilment time, delivery success %, stock-outs, returns
6. Marketing                  Spend and ROAS by channel
7. Wins, misses, risks        3 bullets each
8. Next month                 Goals with numbers, owners, dates
Appendix                      Definitions, data sources, raw tables
```
P&L block generated from a ledger export:
```python
import pandas as pd
gl = pd.read_csv("ledger.csv", parse_dates=["date"])
gl["month"] = gl.date.dt.to_period("M")
pl = gl.pivot_table(index="category", columns="month", values="amount", aggfunc="sum").fillna(0)
order = ["Revenue","COGS","Marketing","Salaries","Rent","Software","Other"]
pl = pl.reindex(order)
pl.loc["Gross profit"] = pl.loc["Revenue"] - pl.loc["COGS"]
pl.loc["Net profit"] = pl.loc["Gross profit"] - pl.loc[order[2:]].sum()
pl.loc["Gross margin %"] = pl.loc["Gross profit"] / pl.loc["Revenue"] * 100
```

## Core moves
- Freeze the template. Changing layout every month destroys comparability.
- Show three columns for every metric: this month, last month, same month last year, plus target.
- Status per KPI: on track (within 5% of target), at risk (5 to 15% below), off track (more than 15% below).
- Cash matters more than profit for small stores: include cash balance and runway in months = cash / average monthly burn.
- Separate one-off items (annual software, equipment) so they do not distort the trend.
- Close the loop: list last month's "next month" goals and whether each was hit.
- Publish on the same working day each month, for example day 5.

## Pitfalls
- Mixing accrual figures from the accountant with cash figures from the bank without labelling them.
- Too many KPIs. If nobody acts on a metric for three months, drop it.
- Missing definitions: "customers" must say whether it means buyers or registered accounts.

## Done when
- [ ] All eight sections are present in the fixed order.
- [ ] Every KPI has last month, last year and target.
- [ ] Last month's goals are scored.
- [ ] Appendix states sources and definitions.
