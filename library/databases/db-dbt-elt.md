---
id: db-dbt-elt
title: ELT pipelines with dbt
category: databases
tags: [dbt, elt, etl, analytics-engineering, data-tests, warehouse]
summary: Build tested ELT pipelines with dbt, from raw sources through staging to marts, with incremental models and CI builds.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# ELT pipelines with dbt

**Use when:** raw data from apps, Salla or Shopify exports, payments and ads lands in a warehouse
(Postgres, BigQuery, Snowflake, DuckDB, ClickHouse) and needs trustworthy, versioned transforms.

## Quick start
```bash
pip install dbt-core dbt-postgres      # or dbt-duckdb, dbt-bigquery (ask first)
dbt init shop_analytics
dbt debug
dbt build                              # run models and tests in dependency order
```

## Layout
```
models/
  staging/     stg_shop__orders.sql      one per source table, rename and cast only
  intermediate/ int_orders_enriched.sql   joins and business logic
  marts/       fct_orders.sql, dim_customer.sql   what dashboards read
```

## Snippet: incremental fact model
```sql
-- models/marts/fct_orders.sql
{{ config(materialized='incremental', unique_key='order_id', on_schema_change='append_new_columns') }}
select o.order_id, o.customer_id, o.ordered_at, o.status, o.total_sar
from {{ ref('stg_shop__orders') }} o
{% if is_incremental() %}
where o.updated_at > (select coalesce(max(updated_at), '1900-01-01') from {{ this }})
{% endif %}
```
```yaml
# models/marts/_marts.yml
models:
  - name: fct_orders
    columns:
      - name: order_id
        data_tests: [unique, not_null]
      - name: customer_id
        data_tests:
          - relationships: { to: ref('dim_customer'), field: customer_id }
      - name: status
        data_tests:
          - accepted_values: { values: ['pending', 'paid', 'shipped', 'cancelled'] }
```

## Core moves
- Load raw data as is (Airbyte, Fivetran, dlt, or custom scripts), then transform in SQL: ELT,
  not ETL.
- Declare raw tables in `sources:` with `loaded_at_field` and run `dbt source freshness`.
- Only reference other models with `ref()` and sources with `source()`; dbt builds the DAG from them.
- Materializations: `view` for staging, `table` for marts, `incremental` for large event tables,
  `ephemeral` for small helpers.
- CI: `dbt build --select state:modified+ --defer --state prod-artifacts/` tests only what changed.
- `dbt docs generate` and `dbt docs serve` give lineage and column docs.
- Snapshots (`dbt snapshot`) capture slowly changing dimensions type 2 from mutable sources.

## Pitfalls
- Incremental filters that miss late arriving or updated rows; use `updated_at`, a lookback
  window, and a periodic `--full-refresh` (ask first).
- Business logic copied into many marts; centralize it in intermediate models.
- Hard coded schema names instead of `ref()` break environments.
- Tests that are never run; `dbt build` runs them, `dbt run` does not.

## Done when
- [ ] Every source has freshness checks and every model has tests on keys.
- [ ] Staging, intermediate and marts layers follow naming conventions.
- [ ] CI builds modified models and their children on each pull request.
- [ ] Docs and lineage are generated and shared with analysts.
