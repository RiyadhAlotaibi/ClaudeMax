---
id: db-cockroachdb
title: CockroachDB
category: databases
tags: [cockroachdb, distributed-sql, serializable, multi-region, postgres-wire]
summary: Build on CockroachDB with retry-safe transactions, non-sequential keys, hash-sharded indexes and multi-region tables.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CockroachDB

**Use when:** the app needs SQL that survives node or region failures with strong consistency,
and Postgres compatibility at the wire level is enough.

## Quick start
```bash
# dev only, no TLS (ask first)
docker run -d --name crdb -p 26257:26257 -p 8080:8080 \
  cockroachdb/cockroach start-single-node --insecure
docker exec -it crdb ./cockroach sql --insecure
```
```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL,
  total DECIMAL(12,2) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  INDEX (customer_id, created_at DESC)
);
```

## Core moves
- Isolation is SERIALIZABLE by default; the client must retry on SQLSTATE `40001`. Wrap
  transactions in a retry loop (most drivers and ORMs have a CockroachDB helper).
- Avoid sequential primary keys, which send all inserts to one range; use UUIDs, or a
  hash-sharded index: `CREATE INDEX ON events (ts) USING HASH;`
- Inspect data placement with `SHOW RANGES FROM TABLE orders;` and hot ranges in the DB Console.
- Multi region: `ALTER DATABASE shop SET PRIMARY REGION "me-central1";`, add regions, then
  `ALTER TABLE users SET LOCALITY REGIONAL BY ROW;` so each row lives near its user.
- Reference tables read everywhere: `SET LOCALITY GLOBAL`.
- Stale but fast reads: `SELECT ... AS OF SYSTEM TIME follower_read_timestamp();`
- Schema changes are online, but run them one at a time and outside explicit transactions.
- Use `EXPLAIN ANALYZE (DISTSQL)` to see which nodes did the work.

## Pitfalls
- Not every Postgres feature exists (some extensions, triggers support is recent and limited);
  test the ORM against CockroachDB, not Postgres.
- Long transactions touching many rows hit contention and retries; keep them small and batch
  bulk updates by primary key ranges.
- `SELECT FOR UPDATE` early in a transaction reduces retries for read then write flows.
- Licensing changed in late 2024 to a single enterprise license with a free tier for small
  companies; confirm terms before self hosting in production.

## Done when
- [ ] All write paths run inside a retry loop for `40001`.
- [ ] No hot range from sequential keys (DB Console hot ranges page is calm under load).
- [ ] Multi region tables have an explicit locality.
- [ ] Production cluster runs with TLS certificates, never `--insecure`.
