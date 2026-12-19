---
id: report-pivot-tables
title: Pivot Tables
category: reports
tags: [pivot, pandas, excel, aggregation, crosstab]
summary: Build pivot tables in pandas and Excel to summarise sales by any two dimensions, with totals, shares and period comparisons.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Pivot Tables

**Use when:** the question is "X by Y": revenue by city and month, orders by category and payment method, returns by product and reason.

## Quick start
```python
import pandas as pd
o = pd.read_parquet("orders_clean.parquet")
o["month"] = o.created_at.dt.to_period("M").astype(str)

pv = pd.pivot_table(o, index="city", columns="month", values="total",
                    aggfunc="sum", fill_value=0, margins=True, margins_name="Total")
pv = pv.sort_values("Total", ascending=False)

share = pd.crosstab(o.city, o.payment_method, normalize="index").round(3) * 100   # row %
multi = o.pivot_table(index=["category"], columns="month",
                      values=["total", "order_id"], aggfunc={"total": "sum", "order_id": "nunique"})
last2 = pv.drop(columns="Total").iloc[:, -2:]
pv["MoM %"] = (last2.iloc[:, 1] / last2.iloc[:, 0] - 1).mul(100).round(1)
pv.to_excel("pivot.xlsx", sheet_name="City x Month")
```
Native Excel pivot alternative: put clean data in an Excel table (Ctrl+T), then Insert, PivotTable, so the user can drag fields.

## Core moves
- Rows hold the dimension with more values (cities, products), columns hold the one with fewer (months, channels).
- `margins=True` adds totals. Check that the grand total equals the raw sum.
- `aggfunc` per value: sum for money, `nunique` for order and customer counts, mean only with a count next to it.
- `normalize="index"` in crosstab gives row percentages, `"columns"` column percentages. Say which in the title.
- Limit rows: top 10 plus "Other" built with `o.city.where(o.city.isin(top10), "Other")`.
- Sort rows by total, keep columns in time order.
- Heatmap styling for screens: `pv.style.background_gradient(cmap="YlOrBr")`.

## Pitfalls
- Summing order totals after merging order items duplicates revenue per item. Pivot from the right grain.
- Mean of percentages is not the overall percentage. Recompute from totals.
- Period objects in columns break some Excel writers. Convert to string as above.

## Done when
- [ ] Grand total matches the raw data sum.
- [ ] Row or column percentages are labelled.
- [ ] Long tails collapsed into "Other".
