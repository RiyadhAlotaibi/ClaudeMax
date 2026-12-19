---
id: db-star-schema
title: Data warehouse modelling with star schemas
category: databases
tags: [star-schema, kimball, data-warehouse, facts, dimensions, scd]
summary: Model analytics data as star schemas with a declared grain, fact and dimension tables, a date dimension and SCD type 2.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Data warehouse modelling with star schemas

**Use when:** building a reporting layer or BI dashboards (Power BI, Metabase, Looker Studio)
over sales, orders, inventory or marketing data.

## Quick start: (Kimball four steps)
1. Pick the business process: orders, payments, stock movements.
2. Declare the grain in one sentence: "one row per order line".
3. Choose dimensions that describe the grain: date, customer, product, store, channel.
4. Choose facts: numeric measures at that grain (quantity, net amount, discount, VAT).

## Snippet
```sql
CREATE TABLE dim_date (
  date_key int PRIMARY KEY,              -- 20261219
  full_date date NOT NULL,
  day_name_ar text, day_name_en text,
  month_num int, month_name_ar text, year int, quarter int,
  hijri_year int, hijri_month int, hijri_month_name_ar text,
  is_weekend boolean,                    -- Friday and Saturday in Saudi Arabia
  is_ramadan boolean, is_holiday boolean
);
CREATE TABLE dim_product (
  product_key bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,   -- surrogate key
  product_id bigint NOT NULL,                                    -- natural key from source
  name_ar text, name_en text, category text, brand text,
  valid_from date NOT NULL, valid_to date, is_current boolean NOT NULL   -- SCD type 2
);
CREATE TABLE fct_order_line (
  date_key int NOT NULL REFERENCES dim_date,
  product_key bigint NOT NULL REFERENCES dim_product,
  customer_key bigint NOT NULL,
  store_key int NOT NULL,
  order_id bigint NOT NULL,              -- degenerate dimension
  quantity int NOT NULL,
  net_amount_sar numeric(14,2) NOT NULL,
  vat_amount_sar numeric(14,2) NOT NULL
);
```

## Core moves
- Facts are long and narrow (keys plus measures); dimensions are wide and descriptive.
- Surrogate keys on dimensions decouple the warehouse from source id changes and enable history.
- SCD type 1 overwrites (fix a typo); type 2 adds a new row with `valid_from`, `valid_to`,
  `is_current` so old sales keep the category that applied at the time.
- Fact table types: transaction (one row per event), periodic snapshot (stock per day),
  accumulating snapshot (order lifecycle with several date keys).
- Measures: additive (amount), semi additive (stock balance, do not sum across days), non additive
  (ratios, store numerator and denominator instead).
- Conformed dimensions (same `dim_date`, `dim_customer`) let you compare processes side by side.
- Columnar warehouses (BigQuery, ClickHouse, DuckDB) also handle one big wide table well for a
  single dashboard; keep the star as the source of truth.

## Pitfalls
- Undeclared or mixed grain (order header totals next to line items) double counts revenue.
- Snowflaking every dimension into many small tables slows BI tools and confuses users.
- Joining facts directly to each other; join through shared dimensions instead.
- Forgetting the unknown member row (key -1) for late or missing dimension values.

## Done when
- [ ] Each fact table has a written grain statement.
- [ ] Dimensions use surrogate keys and SCD rules are chosen per attribute.
- [ ] `dim_date` includes Gregorian and Hijri attributes and Saudi weekends.
- [ ] Totals in the mart reconcile with the source system for a sample month.
