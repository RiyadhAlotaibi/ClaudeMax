---
id: db-mysql-mariadb
title: MySQL and MariaDB
category: databases
tags: [mysql, mariadb, innodb, utf8mb4, replication, online-ddl]
summary: Set up and tune MySQL or MariaDB with InnoDB, utf8mb4, strict mode, slow query logging and online schema changes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# MySQL and MariaDB

**Use when:** a project runs on MySQL 8.x or MariaDB 10.11/11.x (common on shared hosting,
WordPress, Laravel, Salla style stacks) and needs correct setup or performance work.

## Quick start
```bash
# local instance (ask first)
docker run -d --name my -e MYSQL_ROOT_PASSWORD=dev -p 3306:3306 mysql:8.4
mysql -h 127.0.0.1 -uroot -pdev
```
```sql
CREATE DATABASE shop CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
CREATE TABLE shop.customer (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(191) NOT NULL,
  name VARCHAR(120) NOT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY uq_customer_email (email)
) ENGINE=InnoDB;
```

## Core moves
- Always `utf8mb4`. In MySQL `utf8` means 3 byte `utf8mb3` and breaks on emoji and some
  scripts. MariaDB 11 offers the newer `utf8mb4_uca1400_ai_ci` collation.
- Keep `sql_mode` strict (`STRICT_TRANS_TABLES`, `ONLY_FULL_GROUP_BY`) so bad data errors out.
- Size `innodb_buffer_pool_size` to about 70% of RAM on a dedicated server.
- Enable the slow log: `slow_query_log=1`, `long_query_time=0.5`, then summarise with
  `pt-query-digest /var/lib/mysql/host-slow.log`.
- Online DDL: `ALTER TABLE t ADD COLUMN c INT, ALGORITHM=INSTANT;` is metadata only on
  MySQL 8.0.29+. For heavy changes use `gh-ost` or `pt-online-schema-change`.
- Logical backup without locking InnoDB: `mysqldump --single-transaction --routines
  --triggers --hex-blob shop > shop.sql`.
- Replication: GTID based (`gtid_mode=ON`, `enforce_gtid_consistency=ON`), check lag with
  `SHOW REPLICA STATUS\G`.
- Read plans with `EXPLAIN FORMAT=TREE` or `EXPLAIN ANALYZE` (8.0.18+).

## Pitfalls
- Comparing a `VARCHAR` column to a number (`WHERE phone = 966500000000`) casts every row and
  skips the index; quote the value.
- Default isolation is REPEATABLE READ with gap locks; range updates can deadlock under load.
  Retry on error 1213.
- MariaDB and MySQL have diverged: JSON is a `LONGTEXT` alias in MariaDB, and replication,
  GTID formats and some functions differ. Do not swap one for the other blindly.
- `VARCHAR(255)` with utf8mb4 inside a composite unique index can hit the 3072 byte key limit.
- `TIMESTAMP` overflows in 2038; use `DATETIME(3)` and store UTC.

## Done when
- [ ] Server, database and tables use utf8mb4 with one consistent collation.
- [ ] Strict `sql_mode` is on and the app still passes its tests.
- [ ] Slow log is enabled and the top digest entries are indexed or rewritten.
- [ ] Backups use `--single-transaction` and a restore was tested.
- [ ] App user has only DML grants on its own schema.
