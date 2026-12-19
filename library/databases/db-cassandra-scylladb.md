---
id: db-cassandra-scylladb
title: Cassandra and ScyllaDB
category: databases
tags: [cassandra, scylladb, cql, wide-column, time-series, nodetool]
summary: Design query-first Cassandra or ScyllaDB tables with good partition keys, bounded partitions and correct consistency levels.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cassandra and ScyllaDB

**Use when:** the workload is write heavy at large scale (events, IoT, messaging, activity feeds)
across multiple nodes or regions, and queries are known in advance. ScyllaDB is a C++ rewrite that
speaks the same CQL with a shard per core design.

## Quick start
```bash
# single node for development (ask first)
docker run -d --name scylla -p 9042:9042 scylladb/scylla --smp 1
docker exec -it scylla cqlsh
```
```sql
CREATE KEYSPACE iot WITH replication =
  {'class': 'NetworkTopologyStrategy', 'dc1': 3};
CREATE TABLE iot.reading_by_sensor_day (
  sensor_id text, day date, ts timestamp, value double,
  PRIMARY KEY ((sensor_id, day), ts)
) WITH CLUSTERING ORDER BY (ts DESC);
SELECT ts, value FROM iot.reading_by_sensor_day
WHERE sensor_id = 's-17' AND day = '2026-12-19' LIMIT 100;
```

## Core moves
- Design one table per query. Write the query list first, then the tables; duplicate data freely.
- Partition key spreads data across nodes; clustering columns sort rows inside a partition.
- Keep partitions bounded: aim for under about 100 MB and 100k rows. Bucket time series by day
  or hour inside the partition key, as above.
- Use `LOCAL_QUORUM` for reads and writes with RF 3, which survives one node down per DC.
- Batch only rows of the same partition; multi partition batches are for atomicity, not speed.
- Set a TTL on data with a natural lifetime: `INSERT ... USING TTL 2592000`.
- Operations: `nodetool status`, `nodetool tablestats iot`, and regular repairs (Cassandra
  Reaper, or Scylla Manager for ScyllaDB).

## Pitfalls
- `ALLOW FILTERING` means a cluster wide scan; if you need it, you need another table.
- Deletes write tombstones; many deletes in one partition slow reads until compaction after
  `gc_grace_seconds` (default 10 days). Prefer TTLs and time bucketing.
- Lightweight transactions (`IF NOT EXISTS`) run Paxos and are several times slower; use only
  for true uniqueness checks.
- Secondary indexes on high cardinality columns perform badly; use a lookup table instead.
- Hot partitions (one celebrity user, one sensor id) overload a few replicas; add a bucket
  suffix to the key.

## Done when
- [ ] Every query maps to exactly one table and needs no `ALLOW FILTERING`.
- [ ] Partition size estimates are written down and bounded by a time bucket.
- [ ] Keyspaces use `NetworkTopologyStrategy` with RF 3 in production.
- [ ] Consistency levels are set in the driver config, not left to defaults.
- [ ] Repairs are scheduled and `nodetool status` shows all nodes `UN`.
