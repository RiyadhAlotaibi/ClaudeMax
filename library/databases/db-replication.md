---
id: db-replication
title: Replication and read replicas
category: databases
tags: [replication, read-replicas, failover, streaming, logical-replication, gtid]
summary: Set up and monitor physical and logical replication, read replicas, lag alerts and failover for Postgres and MySQL.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Replication and read replicas

**Use when:** you need high availability, read scaling, a reporting copy, or a migration path to a
new server or major version.

## Quick start: Kinds of replication
| Kind | Copies | Good for |
| --- | --- | --- |
| Physical streaming (Postgres) | Whole cluster, byte for byte | HA standby, read replicas |
| Logical (Postgres publications) | Chosen tables, row changes | Upgrades, partial copies, CDC |
| MySQL binlog with GTID | Row events | Replicas, HA, CDC |

## Snippet: Postgres
```sql
-- on the primary: monitor replicas
SELECT application_name, state, sync_state,
       write_lag, flush_lag, replay_lag
FROM pg_stat_replication;

-- logical replication of two tables to another server (ask first)
CREATE PUBLICATION shop_pub FOR TABLE orders, order_line;      -- on source
CREATE SUBSCRIPTION shop_sub
  CONNECTION 'host=10.0.0.5 dbname=shop user=replicator'
  PUBLICATION shop_pub;                                          -- on target
```
```bash
# new physical replica from the primary (ask first)
pg_basebackup -h 10.0.0.4 -U replicator -D /var/lib/postgresql/17/main -R -X stream -P
```

## Snippet: MySQL
```sql
CHANGE REPLICATION SOURCE TO SOURCE_HOST='10.0.0.4', SOURCE_USER='replicator',
  SOURCE_PASSWORD='***', SOURCE_AUTO_POSITION=1, SOURCE_SSL=1;   -- (ask first)
START REPLICA;
SHOW REPLICA STATUS\G      -- check Replica_IO_Running, Replica_SQL_Running, Seconds_Behind_Source
```

## Core moves
- Async replication is the default: fast, but a failover can lose the last transactions.
  Synchronous (`synchronous_standby_names`, `synchronous_commit = on`) trades latency for zero loss.
- Alert when replica lag exceeds your RPO (for example 30 seconds).
- Automate failover with Patroni (Postgres) or Orchestrator / Group Replication (MySQL), or use
  a managed service; never hand promote at 3 am without a runbook.
- Route only lag tolerant reads (reports, search pages) to replicas.
- Read your own writes: after a user writes, read from the primary for a few seconds or until the
  replica LSN passes the write LSN.

## Pitfalls
- Inactive replication slots keep WAL forever and fill the disk; set `max_slot_wal_keep_size`
  and alert on `pg_replication_slots` where `active = false`.
- Logical replication does not copy DDL or sequences; apply schema changes on both sides first.
- Long queries on a hot standby get cancelled by replay conflicts; use
  `hot_standby_feedback = on` carefully or a dedicated reporting replica.
- A replica is not a backup: a `DROP TABLE` replicates in milliseconds.

## Done when
- [ ] Replicas exist with lag monitoring and alerts tied to the RPO.
- [ ] Failover is automated or documented and was rehearsed.
- [ ] The app routes reads deliberately and handles read your own writes.
- [ ] Replication slots are monitored for inactivity.
