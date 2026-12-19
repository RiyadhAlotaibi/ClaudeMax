---
id: db-timescaledb
title: TimescaleDB
category: databases
tags: [timescaledb, postgres, time-series, hypertables, continuous-aggregates, compression]
summary: Turn Postgres into a time series store with TimescaleDB hypertables, continuous aggregates, compression and retention policies.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# TimescaleDB

**Use when:** time series data (metrics, sensor readings, prices, events) should live in Postgres
next to relational data, with SQL joins, instead of a separate time series database.

## Quick start
```bash
# Postgres with TimescaleDB preinstalled (ask first)
docker run -d --name tsdb -p 5432:5432 -e POSTGRES_PASSWORD=dev timescale/timescaledb:latest-pg17
```
```sql
CREATE EXTENSION IF NOT EXISTS timescaledb;
CREATE TABLE metrics (
  ts timestamptz NOT NULL,
  device_id int NOT NULL,
  value double precision NOT NULL
);
SELECT create_hypertable('metrics', by_range('ts', INTERVAL '1 day'));
CREATE INDEX ON metrics (device_id, ts DESC);

SELECT time_bucket('15 minutes', ts) AS bucket, device_id, avg(value)
FROM metrics WHERE ts > now() - INTERVAL '6 hours'
GROUP BY bucket, device_id ORDER BY bucket;
```

## Recipe: rollups, compression, retention
```sql
CREATE MATERIALIZED VIEW metrics_hourly WITH (timescaledb.continuous) AS
SELECT time_bucket('1 hour', ts) AS bucket, device_id,
       avg(value) AS avg_v, max(value) AS max_v
FROM metrics GROUP BY bucket, device_id;
SELECT add_continuous_aggregate_policy('metrics_hourly',
  start_offset => INTERVAL '3 days', end_offset => INTERVAL '1 hour',
  schedule_interval => INTERVAL '30 minutes');

ALTER TABLE metrics SET (timescaledb.compress,
  timescaledb.compress_segmentby = 'device_id', timescaledb.compress_orderby = 'ts DESC');
SELECT add_compression_policy('metrics', INTERVAL '7 days');
SELECT add_retention_policy('metrics', INTERVAL '180 days');   -- deletes old chunks (ask first)
```

## Core moves
- Chunk interval: size it so the most recent chunks of all hypertables fit in about 25% of RAM.
- `segmentby` should be the column you filter by (device, symbol); compression often reaches
  90% or more on metrics.
- Dashboards read continuous aggregates; raw tables serve drill downs only.
- Recent releases call compression "columnstore" (`add_columnstore_policy`); both names map to
  the same feature, check your version's docs.
- Use `timescaledb-tune` once on a new server to set memory and worker settings (ask first).

## Pitfalls
- Some managed Postgres providers ship the Apache only edition without compression or
  continuous aggregates; confirm features before choosing hosting.
- Updating or deleting rows inside compressed chunks is slower; compress only data that has
  settled.
- A unique index on a hypertable must include the time column.
- Retention policies drop whole chunks permanently; confirm the window with the data owner.

## Done when
- [ ] Hypertables have a deliberate chunk interval and a `(key, ts DESC)` index.
- [ ] Dashboards read continuous aggregates with refresh policies.
- [ ] Compression and retention policies are in place and visible in `timescaledb_information.jobs`.
- [ ] Storage size before and after compression is recorded.
