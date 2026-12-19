---
id: db-sharding
title: Sharding and partitioning
category: databases
tags: [sharding, partitioning, citus, vitess, scale-out, shard-key]
summary: Decide when to shard, pick a shard key, use native partitioning first, and scale out with Citus, Vitess or MongoDB.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Sharding and partitioning

**Use when:** a single database node is truly running out of write capacity or storage, or a
table is so large that maintenance and retention are painful.

## Quick start: try these first, in order
1. Fix queries and indexes (see db-indexing-strategy, db-explain-plans).
2. Scale the box vertically; modern servers handle tens of thousands of transactions per second.
3. Add caching and read replicas for read pressure.
4. Partition big tables inside one database.
5. Only then shard across nodes.

## Snippet: native partitioning (Postgres)
```sql
CREATE TABLE events (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  tenant_id bigint NOT NULL,
  ts timestamptz NOT NULL,
  payload jsonb,
  PRIMARY KEY (id, ts)
) PARTITION BY RANGE (ts);
CREATE TABLE events_2026_12 PARTITION OF events
  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');
-- retention becomes a cheap detach plus drop (ask first)
ALTER TABLE events DETACH PARTITION events_2026_01 CONCURRENTLY;
```
Automate monthly partitions with `pg_partman`.

## Snippet: sharding with Citus
```sql
CREATE EXTENSION citus;
SELECT create_distributed_table('orders', 'tenant_id');
SELECT create_distributed_table('order_line', 'tenant_id', colocate_with => 'orders');
SELECT create_reference_table('country');
```

## Core moves
- Shard key rules: high cardinality, even spread, present in almost every query, and keeps
  related rows together. In SaaS that is usually `tenant_id`.
- Hash sharding spreads load evenly; range sharding keeps ranges local but creates hot spots on
  the newest range; directory (lookup) sharding allows moving big tenants.
- Co-locate tables that join on the shard key, and replicate small lookup tables to every shard.
- Use globally unique ids (UUIDv7 or snowflake style) so rows can move between shards.
- Vitess (MySQL) and Citus (Postgres) handle routing and resharding; MongoDB and CockroachDB
  shard automatically by key ranges.

## Pitfalls
- Queries without the shard key fan out to every shard and get slower as you add shards.
- Cross shard transactions and joins are slow or unsupported; design them away.
- A single huge tenant can outgrow a shard; plan to isolate whales on their own shard.
- Partition keys must be part of every unique constraint in Postgres partitioned tables.
- Sharding too early multiplies ops cost for a problem you do not have yet.

## Done when
- [ ] Simpler scaling steps were tried and measured first.
- [ ] Shard key choice is documented against the top 20 queries.
- [ ] Ids are globally unique and tenants can be moved.
- [ ] Partition or shard creation and retention are automated.
