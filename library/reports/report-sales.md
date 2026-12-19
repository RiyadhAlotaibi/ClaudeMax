---
id: report-sales
title: Sales Report
category: reports
tags: [sales, ecommerce, pandas, revenue, aov, kpi]
summary: Turn an order export into a sales report: revenue, orders, AOV, top products, cities, payment mix and returns, with pandas.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Sales Report

**Use when:** the user exports orders from Salla, Zid, Shopify or a database and wants a weekly or monthly sales report.

## Quick start
```python
import pandas as pd
o = pd.read_csv("orders.csv", parse_dates=["created_at"])
o = o[o.status.isin(["completed", "delivered", "shipped"])]          # exclude cancelled and pending
o["month"] = o.created_at.dt.to_period("M")
m = o.groupby("month").agg(orders=("order_id", "nunique"), revenue=("total", "sum"),
                           customers=("customer_id", "nunique"))
m["aov"] = m.revenue / m.orders
m["rev_mom"] = m.revenue.pct_change()
cur = o[o.month == o.month.max()]
top = (pd.read_csv("order_items.csv").merge(cur[["order_id"]], on="order_id")
         .groupby("product_name").agg(units=("qty", "sum"), revenue=("line_total", "sum"))
         .sort_values("revenue", ascending=False).head(10))
city = cur.groupby("city").total.sum().sort_values(ascending=False)
pay = cur.groupby("payment_method").order_id.nunique() / cur.order_id.nunique()
returns_rate = cur.returned.mean()
```

## Core moves
- Define revenue once and print it in the report: gross of VAT or net of VAT, before or after discounts and shipping. Saudi stores usually show VAT-inclusive prices; finance wants net (gross / 1.15).
- Core KPIs: revenue, orders, AOV, units per order, new vs returning customers, conversion rate (if sessions exist), refund and return rate.
- Always compare: month over month and same month last year. Seasonal months (Ramadan, Eid, White Friday, National Day on 23 September, Founding Day on 22 February) need YoY to be fair.
- Breakdowns that matter in KSA: city (Riyadh, Jeddah, Dammam, Makkah, Madinah), payment method (Mada, Apple Pay, credit card, Tabby, Tamara, COD), channel (Snapchat, TikTok, Instagram, Google, direct).
- Top 10 products by revenue and the bottom movers with stock on hand.
- Pareto check: share of revenue from the top 20% of products.
- End with three actions tied to the numbers.

## Pitfalls
- Counting cancelled or unpaid COD orders as revenue. Filter statuses explicitly and list which ones counted.
- Using order date for some metrics and payment date for others. Pick one per report.
- Averages hide big orders. Show median order value next to AOV when a few B2B orders exist.

## Done when
- [ ] Revenue definition and included statuses are stated.
- [ ] MoM and YoY comparisons are shown.
- [ ] City, payment and product breakdowns sum to the total.
- [ ] Three actions are listed with owners.
