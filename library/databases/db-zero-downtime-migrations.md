---
id: db-zero-downtime-migrations
title: Migrations without downtime
category: databases
tags: [migrations, expand-contract, online-ddl, locks, deploys, backfill]
summary: Change live schemas safely with expand and contract, lock timeouts, concurrent indexes, batched backfills and NOT VALID constraints.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Migrations without downtime

**Use when:** a schema change must ship to a production database that serves traffic, and a
table lock of even a few seconds would cause errors.

## Quick start: expand and contract (rename `phone` to `mobile`)
1. Expand: add the new nullable column. Deploy.
2. Dual write: app writes both columns. Deploy.
3. Backfill old rows in batches.
4. Switch reads to the new column. Deploy.
5. Stop writing the old column. Deploy.
6. Contract: drop the old column in a later release (ask first).

## Snippet (Postgres)
```sql
SET lock_timeout = '5s';            -- fail fast instead of queueing behind a long query
SET statement_timeout = '15min';

ALTER TABLE customer ADD COLUMN mobile text;          -- metadata only, instant

-- backfill in batches, run repeatedly until 0 rows
UPDATE customer SET mobile = phone
WHERE id IN (SELECT id FROM customer WHERE mobile IS NULL AND phone IS NOT NULL LIMIT 5000);

CREATE INDEX CONCURRENTLY customer_mobile_idx ON customer (mobile);

-- NOT NULL without a long lock: validate a check first (Postgres 12+ reuses it)
ALTER TABLE customer ADD CONSTRAINT mobile_nn CHECK (mobile IS NOT NULL) NOT VALID;
ALTER TABLE customer VALIDATE CONSTRAINT mobile_nn;
ALTER TABLE customer ALTER COLUMN mobile SET NOT NULL;
ALTER TABLE customer DROP CONSTRAINT mobile_nn;

-- foreign keys the same way
ALTER TABLE orders ADD CONSTRAINT orders_customer_fk
  FOREIGN KEY (customer_id) REFERENCES customer (id) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT orders_customer_fk;
```

## Core moves
- Additive changes ship before the code that uses them; destructive changes ship after the code
  stops using them.
- Always set `lock_timeout` in migrations and retry on timeout.
- Adding a column with a constant default is instant since Postgres 11; a volatile default
  (`now()`, `random()`) rewrites the table.
- `CREATE INDEX CONCURRENTLY` cannot run inside a transaction; disable the migration tool's
  transaction wrapper for that file.
- MySQL: `ALGORITHM=INSTANT` or `INPLACE, LOCK=NONE`; for big tables use `gh-ost` or
  `pt-online-schema-change`.
- Lint migrations in CI with `squawk` (Postgres) or `strong_migrations` (Rails).

## Pitfalls
- Changing a column type (`int` to `bigint`) rewrites the table; use a new column plus backfill.
- A failed `CREATE INDEX CONCURRENTLY` leaves an `INVALID` index; drop it and retry.
- One giant backfill `UPDATE` bloats the table and holds row locks; batch and pause between batches.
- Renaming a column or table in one step breaks every running instance of the old code.

## Done when
- [ ] Each step is backward compatible with the code version running before it.
- [ ] Migrations set `lock_timeout` and pass the migration linter.
- [ ] Backfills run in batches with progress logging.
- [ ] The contract step is scheduled after all instances run the new code.
