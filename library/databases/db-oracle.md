---
id: db-oracle
title: Oracle Database
category: databases
tags: [oracle, plsql, sqlcl, rman, 23ai, enterprise]
summary: Work with Oracle Database 19c and 23ai using SQLcl, bind variables, DBMS_XPLAN, correct charsets and RMAN backups.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Oracle Database

**Use when:** an enterprise, government or banking system runs on Oracle and you need to query,
tune, or migrate it safely.

## Quick start
```bash
# Oracle Database 23ai Free in a container (ask first)
docker run -d --name ora -p 1521:1521 -e ORACLE_PASSWORD=dev gvenzl/oracle-free
sql system/dev@localhost:1521/FREEPDB1     # SQLcl, or sqlplus
```
```sql
CREATE TABLE customer (
  id         NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name       VARCHAR2(200 CHAR) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL
);
SELECT * FROM customer ORDER BY id FETCH FIRST 20 ROWS ONLY;
```

## Core moves
- Character set `AL32UTF8` and `CHAR` length semantics (`VARCHAR2(200 CHAR)`), otherwise an
  Arabic name can overflow a byte sized column.
- Always use bind variables (`:id`) from the app; literals cause hard parses and fill the
  shared pool.
- Real plan with actual rows: run the query with `/*+ GATHER_PLAN_STATISTICS */` then
  `SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY_CURSOR(NULL, NULL, 'ALLSTATS LAST'));`
- Refresh optimizer stats after big loads:
  `EXEC DBMS_STATS.GATHER_TABLE_STATS(USER, 'CUSTOMER');`
- Recover from a bad update with flashback query:
  `SELECT * FROM customer AS OF TIMESTAMP SYSTIMESTAMP - INTERVAL '10' MINUTE;`
- Backups through RMAN: `BACKUP DATABASE PLUS ARCHIVELOG;` with the database in
  ARCHIVELOG mode, and `RESTORE DATABASE VALIDATE;` to prove it (ask first).
- 23ai adds a native `BOOLEAN`, JSON relational duality views and a `VECTOR` type.
- Pagination uses `OFFSET n ROWS FETCH NEXT m ROWS ONLY` (12c+), not nested `ROWNUM`.

## Pitfalls
- Empty string equals `NULL` in Oracle; `WHERE col = ''` never matches. Use `IS NULL`.
- AWR, ASH and `V$ACTIVE_SESSION_HISTORY` need the Diagnostics Pack license; on Standard
  Edition use Statspack. Check licensing before running AWR reports.
- `DATE` stores time too; `TRUNC(created) = DATE '2026-01-01'` disables a plain index. Use a
  range predicate instead.
- Identifiers are uppercased unless quoted; avoid quoted mixed case names from ORMs.
- Implicit commit happens on any DDL inside a transaction.

## Done when
- [ ] Database uses AL32UTF8 and text columns use CHAR semantics.
- [ ] App SQL uses binds; top SQL in `V$SQLSTATS` shows few hard parses.
- [ ] Hot statements were checked with `DISPLAY_CURSOR` actual rows.
- [ ] RMAN backups run and a validate or test restore passed.
- [ ] Licensed features in use are confirmed with the owner.
