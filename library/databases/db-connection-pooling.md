---
id: db-connection-pooling
title: Connection pooling
category: databases
tags: [pgbouncer, pooling, connections, serverless, hikaricp, proxysql]
summary: Size app pools and run PgBouncer or similar poolers correctly, including transaction mode limits and serverless setups.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Connection pooling

**Use when:** the database hits `too many connections`, latency spikes under load, or the app runs
on serverless functions or many containers that each open their own connections.

## Quick start: pgbouncer.ini
```ini
[databases]
shop = host=10.0.0.4 port=5432 dbname=shop

[pgbouncer]
listen_addr = 0.0.0.0
listen_port = 6432
auth_type = scram-sha-256
auth_file = /etc/pgbouncer/userlist.txt
pool_mode = transaction
default_pool_size = 20
max_client_conn = 2000
max_prepared_statements = 200
server_idle_timeout = 300
```

## Core moves
- Each Postgres connection is a process using several MB; a few hundred active connections is
  usually the practical ceiling. Thousands of clients belong behind a pooler.
- Start pool size near `(CPU cores * 2) + disks` per database server (the HikariCP rule), then
  tune by measuring; more connections rarely means more throughput.
- Budget across instances: `app pool max * instances + admin headroom < max_connections`.
- PgBouncer modes: `session` (one server connection per client session), `transaction`
  (shared between transactions, best ratio), `statement` (no multi statement transactions).
- Transaction mode supports protocol level prepared statements since PgBouncer 1.21 when
  `max_prepared_statements` is set.
- App side pools: node-postgres `new Pool({ max: 10, idleTimeoutMillis: 30000 })`, SQLAlchemy
  `pool_size`, HikariCP `maximumPoolSize`, .NET `Max Pool Size` in the connection string.
- Serverless: keep each function instance at 1 to 2 connections and point it at a pooler
  (PgBouncer, RDS Proxy, Supavisor, Neon pooled URL).
- MySQL: ProxySQL or the MySQL Router; same sizing logic.
- Set timeouts: connection acquire timeout in the app, `statement_timeout` in the database.

## Pitfalls
- Transaction mode breaks session state: `SET` without `LOCAL`, session advisory locks,
  `LISTEN/NOTIFY`, temp tables across transactions. Use `SET LOCAL` and a direct connection for
  migrations and listeners.
- Raising `max_connections` instead of pooling increases memory and lock contention.
- Leaked connections (not released on error) drain the pool; always release in `finally` or use
  the pool's query helper.
- Pool per request (creating a new Pool in a handler) defeats pooling entirely.

## Done when
- [ ] Total possible connections across all instances stays below the server limit.
- [ ] A pooler sits in front of the database for serverless or high fan out clients.
- [ ] Migrations and LISTEN clients use a direct connection.
- [ ] Pool wait time and active connections are graphed and alerted.
