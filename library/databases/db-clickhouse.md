---
id: db-clickhouse
title: ClickHouse
category: databases
tags: [clickhouse, olap, columnar, mergetree, analytics, materialized-views]
summary: Run fast analytics on ClickHouse with the right MergeTree ORDER BY, batched inserts, rollup views and partition hygiene.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# ClickHouse

**Use when:** you need sub second aggregations over billions of rows: product analytics, logs,
observability, ad events, or a reporting backend that Postgres can no longer keep up with.

## Quick start
```bash
# local server (ask first)
docker run -d --name ch -p 8123:8123 -p 9000:9000 clickhouse/clickhouse-server
docker exec -it ch clickhouse-client
```
```sql
CREATE TABLE events (
  ts         DateTime64(3, 'UTC'),
  store_id   UInt32,
  event      LowCardinality(String),
  user_id    UInt64,
  amount     Decimal(12,2)
) ENGINE = MergeTree
PARTITION BY toYYYYMM(ts)
ORDER BY (store_id, event, ts)
TTL toDateTime(ts) + INTERVAL 13 MONTH;
```

## Core moves
- `ORDER BY` is the primary index: put low cardinality filter columns first, time last. Pick it
  from the WHERE clauses of your top queries.
- Partition by month (or day for huge tables); partitions are for dropping old data, not for
  speeding up queries.
- Insert in batches of thousands of rows, or enable `async_insert=1` for many small writers.
- `LowCardinality(String)` for columns with under about 10k distinct values.
- Pre-aggregate with a materialized view into `AggregatingMergeTree` or `SummingMergeTree`:
  ```sql
  CREATE MATERIALIZED VIEW daily_sales_mv ENGINE = SummingMergeTree
  ORDER BY (store_id, day) AS
  SELECT store_id, toDate(ts) AS day, sum(amount) AS revenue, count() AS orders
  FROM events WHERE event = 'purchase' GROUP BY store_id, day;
  ```
- Upserts: `ReplacingMergeTree(version)` and query with `FINAL` or `argMax`, knowing merges
  dedupe eventually.
- Ad hoc files without a server: `clickhouse local -q "SELECT count() FROM file('x.parquet')"`.

## Pitfalls
- Single row inserts create one part each and trigger "Too many parts"; check
  `system.parts` and batch.
- `ALTER TABLE ... UPDATE/DELETE` are heavy mutations rewriting parts; use lightweight
  `DELETE FROM` sparingly, or model changes as new rows.
- Joins put the right table in memory; keep the smaller table on the right or use dictionaries.
- `SELECT *` defeats columnar storage; select only needed columns.
- `Nullable` columns cost extra; prefer defaults like `0` or `''` when null has no meaning.

## Done when
- [ ] ORDER BY matches the filters of the top 5 queries.
- [ ] Ingestion batches or uses async inserts, and active parts per partition stay low.
- [ ] Rollup views serve dashboards instead of raw scans.
- [ ] TTL or partition drops enforce the retention policy.
