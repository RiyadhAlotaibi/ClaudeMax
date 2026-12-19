---
id: db-transactions-isolation
title: Transactions and isolation levels
category: databases
tags: [transactions, isolation, locking, concurrency, deadlocks, acid]
summary: Pick isolation levels, prevent lost updates and write skew, use row locks and SKIP LOCKED queues, and retry safely.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Transactions and isolation levels

**Use when:** money, stock, bookings or counters can be changed by two requests at once, or you
see deadlocks, double spending or oversold inventory.

## Quick start: Levels and anomalies
| Level | Prevents | Still allows |
| --- | --- | --- |
| Read Committed | dirty reads | non repeatable reads, lost updates, write skew |
| Repeatable Read | above plus non repeatable reads | write skew (Postgres), phantoms in some engines |
| Serializable | all anomalies | nothing, but transactions may fail and need retry |

Defaults: Postgres, Oracle and SQL Server use Read Committed; MySQL InnoDB uses Repeatable Read.

## Snippet: never oversell stock (Postgres)
```sql
BEGIN;
-- atomic conditional update: no read then write race
UPDATE product SET stock = stock - 1
WHERE id = $1 AND stock >= 1
RETURNING stock;            -- 0 rows returned means sold out
INSERT INTO order_line (order_id, product_id, qty) VALUES ($2, $1, 1);
COMMIT;
```
```sql
-- job queue: many workers, no double processing
BEGIN;
SELECT id, payload FROM job
WHERE status = 'queued' ORDER BY id
FOR UPDATE SKIP LOCKED LIMIT 10;
-- process, then
UPDATE job SET status = 'done' WHERE id = ANY($1);
COMMIT;
```

## Core moves
- Prefer single atomic statements (`UPDATE ... SET x = x - 1 WHERE x >= 1`) over read, compute,
  write in app code.
- Pessimistic locking: `SELECT ... FOR UPDATE` on the rows you will change, in a consistent order
  (for example by id) to avoid deadlocks.
- Optimistic locking: a `version` column and `UPDATE ... WHERE id = $1 AND version = $2`; zero
  rows updated means someone else won, so reload and retry or report.
- Serializable isolation for complex invariants (no two doctors off call at once); wrap in a
  retry loop on SQLSTATE `40001`, and on `40P01` for deadlocks.
- Keep transactions short: no HTTP calls, emails or user waits inside them.
- Idempotency keys (unique constraint on `request_id`) make retries of payments and orders safe.
- Set `idle_in_transaction_session_timeout` and `lock_timeout` so stuck sessions fail fast.

## Pitfalls
- Autocommit ORMs run each statement in its own transaction; multi step work needs an explicit one.
- Catching an error inside a Postgres transaction leaves it aborted; roll back or use savepoints.
- Retrying a whole request that already charged a card; make side effects idempotent first.
- Using Read Uncommitted or `NOLOCK` for speed returns wrong data.

## Done when
- [ ] Every money or stock change is atomic or guarded by locks or versions.
- [ ] Code retries on serialization failures and deadlocks with a limit and backoff.
- [ ] No external calls happen inside open transactions.
- [ ] A concurrency test (parallel requests) proves no oversell or double charge.
