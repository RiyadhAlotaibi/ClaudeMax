---
id: db-sqlite
title: SQLite
category: databases
tags: [sqlite, embedded, wal, edge, litestream, local-first]
summary: Use SQLite safely in apps, CLIs and small servers with WAL mode, strict tables, pragmas and streaming backups.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SQLite

**Use when:** the app is single server, desktop, mobile, a CLI, a test suite or an edge
deployment and a separate database server would be overkill.

## Quick start
```bash
sqlite3 app.db
```
```sql
PRAGMA journal_mode = WAL;        -- persistent, set once per database file
PRAGMA synchronous = NORMAL;      -- safe with WAL, much faster than FULL
PRAGMA foreign_keys = ON;         -- per connection, off by default
PRAGMA busy_timeout = 5000;       -- wait 5 s for a lock instead of failing
CREATE TABLE note (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
) STRICT;
```

## Core moves
- Run the per connection pragmas (`foreign_keys`, `busy_timeout`) every time you open a
  connection; most drivers have a hook for this.
- `STRICT` tables (3.37+) reject wrong types; without them a text can land in an INTEGER column.
- One writer at a time: keep write transactions short and use `BEGIN IMMEDIATE` for writes so
  lock errors surface at the start, not mid transaction.
- `INTEGER PRIMARY KEY` is the rowid alias and the fastest key.
- Online backup: `sqlite3 app.db ".backup backup.db"` or `VACUUM INTO 'snap.db';`.
- Continuous backup to S3 compatible storage with Litestream (ask first to install).
- Full text search is built in through FTS5 (see db-full-text-search).
- Inspect plans with `EXPLAIN QUERY PLAN SELECT ...`; look for `SCAN` on big tables.
- Run `PRAGMA optimize;` before closing long lived connections to refresh statistics.

## Pitfalls
- Never put the database on a network share (SMB, NFS); file locking is unreliable there.
- Copying the `.db` file while the app runs can produce a corrupt copy; also the `-wal` file
  holds recent commits. Use `.backup` instead.
- `ALTER TABLE` is limited: `DROP COLUMN` exists since 3.35, but type changes need the
  create new table, copy, rename pattern.
- Dates have no native type; store ISO 8601 text in UTC or Unix integers, never mixed.
- Many concurrent writers (busy API with heavy writes) means time to move to Postgres.

## Done when
- [ ] WAL mode is on and `foreign_keys` is enabled on every connection.
- [ ] Tables are `STRICT` or the app validates types itself.
- [ ] A backup runs through `.backup`, `VACUUM INTO` or Litestream, and a restore was opened.
- [ ] Hot queries show `SEARCH ... USING INDEX` in `EXPLAIN QUERY PLAN`.
