---
id: db-postgresql
title: PostgreSQL
category: databases
tags: [postgres, relational, psql, jsonb, tuning, extensions]
summary: Run, tune and operate PostgreSQL with psql, sane config values, JSONB, extensions and routine health checks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PostgreSQL

**Use when:** the project needs a general purpose relational database, or an existing Postgres
instance needs setup, tuning, or a health check.

## Quick start
```bash
# local instance (ask first)
docker run -d --name pg -e POSTGRES_PASSWORD=dev -p 5432:5432 \
  -v pgdata:/var/lib/postgresql/data postgres:17
psql "postgresql://postgres:dev@localhost:5432/postgres"
```
```sql
CREATE DATABASE shop;
\c shop
CREATE TABLE product (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sku        text NOT NULL UNIQUE,
  name       text NOT NULL,
  price      numeric(12,2) NOT NULL CHECK (price >= 0),
  attrs      jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX product_attrs_gin ON product USING gin (attrs jsonb_path_ops);
```

## Core moves
- Keys: `bigint GENERATED ALWAYS AS IDENTITY`, or `uuid` via `gen_random_uuid()` (built in
  since 13); Postgres 18 adds `uuidv7()` for time ordered ids. Avoid legacy `serial`.
- Types: always `timestamptz`, `text` unless a real length rule exists, `numeric` for money.
- psql habits: `\dt+` for sizes, `\d+ table`, `\x auto`, `\timing on`, `\watch 2`.
- Starting config for a dedicated 16 GB box: `shared_buffers=4GB`,
  `effective_cache_size=12GB`, `work_mem=32MB`, `maintenance_work_mem=1GB`,
  `random_page_cost=1.1` on SSD. Change with `ALTER SYSTEM` then reload (ask first).
- Turn on `pg_stat_statements` via `shared_preload_libraries` and review the top queries by
  `total_exec_time` every release.
- JSONB only for sparse attributes; query with `attrs @> '{"color":"red"}'` so GIN is used.
- Keep autovacuum on; for hot tables set `autovacuum_vacuum_scale_factor = 0.02` per table.
- Watch `pg_stat_user_tables` (`n_dead_tup`, `last_autovacuum`) and cache hit ratio above 99%.

## Snippet
```sql
SELECT query, calls, round(total_exec_time) AS ms, round(mean_exec_time, 2) AS avg_ms
FROM pg_stat_statements ORDER BY total_exec_time DESC LIMIT 10;
```

## Pitfalls
- `SELECT count(*)` on a huge table is a full scan; use `reltuples` from `pg_class` for
  estimates on dashboards.
- Sessions stuck `idle in transaction` block vacuum; set
  `idle_in_transaction_session_timeout = '60s'`.
- `CREATE INDEX` without `CONCURRENTLY` blocks writes on a live table.
- A major upgrade needs `pg_upgrade` or logical replication, never just a new binary.
- Raising `max_connections` to thousands wastes memory; put PgBouncer in front instead.

## Done when
- [ ] Every table has a primary key and `timestamptz` audit columns.
- [ ] `pg_stat_statements` is on and the top 10 queries were reviewed.
- [ ] Memory settings match the machine size instead of the defaults.
- [ ] A backup plus a tested restore exists (see db-backups-pitr).
- [ ] The app connects through a pooler with a non-superuser role.
