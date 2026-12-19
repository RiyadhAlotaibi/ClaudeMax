---
id: db-explain-plans
title: Reading EXPLAIN plans
category: databases
tags: [explain, query-plan, performance, postgres, mysql, tuning]
summary: Read EXPLAIN ANALYZE output in Postgres and MySQL, spot bad estimates, scans, sorts and joins, and fix the real cause.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Reading EXPLAIN plans

**Use when:** a specific query is slow and you need to know why before adding indexes or
rewriting it.

## Quick start
```sql
-- Postgres: real timings and buffer usage
EXPLAIN (ANALYZE, BUFFERS, VERBOSE)
SELECT o.id, o.total FROM orders o
WHERE o.customer_id = 42 AND o.created_at > now() - interval '30 days'
ORDER BY o.created_at DESC LIMIT 20;

-- ANALYZE executes the statement; wrap writes so nothing persists
BEGIN; EXPLAIN ANALYZE UPDATE orders SET status = 'paid' WHERE id = 1; ROLLBACK;

-- MySQL 8.0.18+
EXPLAIN ANALYZE SELECT ...;
EXPLAIN FORMAT=TREE SELECT ...;
```

## Core moves
- Read inside out: the most indented node runs first and feeds its parent.
- Each node shows `cost=startup..total rows=estimated` then `actual time=first..last rows=actual loops=N`.
  Multiply time and rows by `loops` for the true total.
- Estimated vs actual rows off by 10x or more means stale or missing statistics: run `ANALYZE table;`
  or add extended statistics for correlated columns (`CREATE STATISTICS ... (dependencies)`).
- `Seq Scan` on a big table with a selective filter and many `Rows Removed by Filter` means a
  missing or unusable index.
- `Index Only Scan` with `Heap Fetches: 0` is ideal; many heap fetches mean vacuum is behind.
- `Sort Method: external merge Disk` means the sort spilled; add an index that delivers the order
  or raise `work_mem` for that query.
- Joins: Nested Loop is great for few outer rows and terrible for many; Hash Join suits large
  unsorted sets; Merge Join needs sorted inputs.
- `BUFFERS`: `shared read` came from disk, `shared hit` from cache; high reads explain cold slowness.

## MySQL specifics
- In tabular `EXPLAIN`, `type: ALL` is a full scan; aim for `ref`, `range` or `const`.
- `key` shows the index chosen, `rows` the estimate, `filtered` the percentage kept.
- `Extra: Using filesort` or `Using temporary` on big results points to a missing composite index.

## Pitfalls
- Running `EXPLAIN ANALYZE` on a destructive statement outside a rolled back transaction.
- Testing on a tiny dev database; plans change with data size, so test on realistic volumes.
- Pasting production queries with customer data into public plan visualizers; strip literals
  first or use a self hosted tool.
- Fixing a plan with hints before fixing statistics and indexes.

## Done when
- [ ] The slow node is identified with actual time and rows.
- [ ] Estimates are within a reasonable factor of actual rows.
- [ ] The fix (index, rewrite, stats) is applied and the new plan is captured.
- [ ] Before and after timings are recorded on realistic data.
