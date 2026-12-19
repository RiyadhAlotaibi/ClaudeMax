---
id: db-indexing-strategy
title: Indexing strategy
category: databases
tags: [indexes, btree, gin, brin, composite-index, performance]
summary: Choose the right indexes with composite column order, covering, partial and expression indexes, and remove unused ones.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Indexing strategy

**Use when:** queries are slow, a new feature adds new query shapes, or a table has collected so
many indexes that writes suffer.

## Quick start
1. Collect the real top queries (`pg_stat_statements`, MySQL slow log, Query Store).
2. For each, note equality filters, range filters, sort and selected columns.
3. Design the smallest set of indexes that serves them, then verify with EXPLAIN.
4. Remove indexes nobody uses.

## Snippet (Postgres)
```sql
-- equality first, then the sort or range column
CREATE INDEX CONCURRENTLY orders_cust_created ON orders (customer_id, created_at DESC);
-- covering: answer from the index alone (Index Only Scan)
CREATE INDEX CONCURRENTLY orders_status_cov ON orders (status) INCLUDE (total, created_at);
-- partial: only the rows you query
CREATE INDEX CONCURRENTLY orders_pending ON orders (created_at) WHERE status = 'pending';
-- expression: match the exact expression in WHERE
CREATE UNIQUE INDEX CONCURRENTLY customer_email_lower ON customer (lower(email));
-- unused indexes since stats reset
SELECT relname, indexrelname, idx_scan, pg_size_pretty(pg_relation_size(indexrelid))
FROM pg_stat_user_indexes WHERE idx_scan = 0 ORDER BY pg_relation_size(indexrelid) DESC;
```

## Core moves
- Composite order: equality columns first, then the range or sort column. An index on
  `(a, b, c)` serves `a`, `a,b` and `a,b,c`, not `b` alone (leftmost prefix rule).
- Put the most selective equality column first only when other queries do not need a different
  leading column.
- Index every foreign key column used in joins or cascades.
- B-tree for equality and ranges; GIN for JSONB, arrays and full text; GiST for geometry and
  ranges; BRIN for huge append only tables ordered by time (tiny and cheap).
- Partial indexes for soft deleted or status filtered tables (`WHERE deleted_at IS NULL`).
- Keep total indexes per hot write table small (often 5 or fewer); each one slows every insert.
- MySQL: the InnoDB primary key is the clustered index and every secondary index stores it, so
  keep the primary key short.

## Pitfalls
- Functions on the column (`WHERE date(created_at) = ...`, `lower(email)`) skip a plain index;
  rewrite as a range or add an expression index.
- `LIKE '%term'` cannot use a B-tree; use trigram or full text indexes.
- Low selectivity columns alone (boolean, status with 3 values) rarely help except as partial
  index predicates.
- Duplicate indexes (`(a)` and `(a, b)`) waste space; the composite covers the single.
- Building an index without `CONCURRENTLY` (Postgres) or online DDL (MySQL) blocks writes.

## Done when
- [ ] Each top query has a plan using an appropriate index.
- [ ] Foreign keys used in joins are indexed.
- [ ] Unused and duplicate indexes were reviewed and dropped (ask first).
- [ ] Write latency on hot tables was checked after adding indexes.
