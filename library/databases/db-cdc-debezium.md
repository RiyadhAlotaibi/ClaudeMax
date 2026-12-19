---
id: db-cdc-debezium
title: Change data capture with Debezium
category: databases
tags: [cdc, debezium, kafka, outbox, logical-decoding, binlog]
summary: Stream row level changes from Postgres or MySQL with Debezium, use the outbox pattern and keep replication slots healthy.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Change data capture with Debezium

**Use when:** other systems (search index, cache, warehouse, microservices) must react to database
changes reliably, without dual writes from application code.

## Quick start: Prepare the source
```sql
-- Postgres: postgresql.conf needs wal_level = logical (restart required, ask first)
CREATE ROLE debezium WITH LOGIN REPLICATION PASSWORD '***';
GRANT SELECT ON public.orders, public.outbox TO debezium;
CREATE PUBLICATION dbz_shop FOR TABLE public.orders, public.outbox;
ALTER TABLE public.orders REPLICA IDENTITY FULL;   -- full "before" image on update and delete
```
MySQL needs `binlog_format=ROW`, `binlog_row_image=FULL` and GTID mode on.

## Connector config (Kafka Connect)
```json
{
  "name": "shop-pg",
  "config": {
    "connector.class": "io.debezium.connector.postgresql.PostgresConnector",
    "database.hostname": "10.0.0.4", "database.port": "5432",
    "database.user": "debezium", "database.password": "${file:/secrets/dbz.properties:password}",
    "database.dbname": "shop",
    "topic.prefix": "shop",
    "plugin.name": "pgoutput",
    "publication.name": "dbz_shop",
    "slot.name": "dbz_shop",
    "table.include.list": "public.orders,public.outbox",
    "heartbeat.interval.ms": "10000"
  }
}
```
Register with `curl -X POST -H "Content-Type: application/json" --data @shop-pg.json http://connect:8083/connectors` (ask first).

## Core moves
- Each event carries `before`, `after`, `source` and `op` (`c` create, `u` update, `d` delete,
  `r` snapshot read). Consumers must be idempotent and handle replays.
- Initial snapshot copies existing rows, then streaming continues from the slot position.
- Outbox pattern: in the same transaction as the business change, insert an event row into
  `outbox`; Debezium's Outbox Event Router routes it to a topic. No lost or phantom events.
- Without Kafka, Debezium Server can push to Redis Streams, Pub/Sub, Kinesis or HTTP.
- Heartbeats keep the slot advancing on quiet databases where captured tables rarely change.
- Use a schema registry (Avro or JSON Schema) so consumers survive column additions.

## Pitfalls
- A stopped connector keeps its replication slot, and Postgres keeps all WAL since then until the
  disk fills. Alert on slot lag and set `max_slot_wal_keep_size`.
- Dropping or renaming columns breaks consumers; evolve schemas additively.
- Failover to a replica loses logical slots on older Postgres; Postgres 17 can sync failover slots.
- Big transactions arrive as bursts; size consumer memory and batch accordingly.

## Done when
- [ ] Source config, role and publication are scripted and least privilege.
- [ ] Connector runs with secrets from a provider, not inline.
- [ ] Slot lag and connector status are monitored with alerts.
- [ ] Consumers are idempotent and tested with replays and deletes.
