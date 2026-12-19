---
id: db-backups-pitr
title: Backups and point-in-time restore
category: databases
tags: [backup, restore, pitr, wal, pgbackrest, disaster-recovery]
summary: Protect data with logical and physical backups, WAL or binlog archiving for point-in-time restore, and tested restore drills.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Backups and point-in-time restore

**Use when:** setting up a new production database, auditing an existing one, or recovering from
a bad deploy, a dropped table or a lost server.

## Quick start
1. Agree on RPO (how much data you may lose) and RTO (how long recovery may take).
2. Pick tools that meet them: nightly dumps give RPO of a day; WAL or binlog archiving gives
   seconds to minutes.
3. Follow 3-2-1: three copies, two media, one off site, encrypted, ideally immutable.
4. Restore on a schedule and time it.

## Snippet: Postgres
```bash
# logical backup, compressed custom format
pg_dump -Fc -d shop -f shop_$(date +%F).dump
pg_restore -j 4 -d shop_restore shop_2026-12-19.dump          # (ask first)

# physical base backup plus continuous WAL archiving with pgBackRest (ask first)
pgbackrest --stanza=main --type=full backup
pgbackrest --stanza=main --type=incr backup
# point-in-time restore to just before a bad deploy (ask first, stops the target server)
pgbackrest --stanza=main --delta --type=time \
  --target="2026-12-19 10:41:00+03" --target-action=promote restore
```

## Snippet: MySQL
```bash
mysqldump --single-transaction --routines --triggers --source-data=2 shop | gzip > shop.sql.gz
# PITR: restore the dump, then replay binlogs up to the bad moment (ask first)
mysqlbinlog --stop-datetime="2026-12-19 10:41:00" binlog.000123 binlog.000124 | mysql shop
```

## Core moves
- Logical dumps are portable and good for small databases and migrations; physical backups plus
  WAL are the only practical path for large databases and PITR.
- Postgres tools: pgBackRest or WAL-G (compression, encryption, retention, parallelism). Postgres
  17 also adds incremental `pg_basebackup --incremental` with `pg_combinebackup`.
- MySQL tools: Percona XtraBackup for hot physical backups, binlogs for PITR.
- SQL Server: full, differential and log backups; restore with `STOPAT`.
- Managed services (RDS, Cloud SQL, Neon, Supabase) offer PITR windows; check the retention days
  and enable it explicitly.
- Monitor: alert when the last successful backup or archived WAL is older than the RPO.

## Pitfalls
- Backups that were never restored are hopes, not backups.
- Storing backups on the same server or same cloud account as the database; ransomware and
  account compromise take both.
- Forgetting globals: `pg_dump` skips roles; also run `pg_dumpall --globals-only`.
- WAL archive gaps break PITR silently; verify with `pgbackrest check` or `archive_status`.

## Done when
- [ ] RPO and RTO are written down and the setup meets them.
- [ ] Backups are encrypted, off site and retained per policy.
- [ ] A full restore and a PITR to a chosen timestamp were performed and timed this quarter.
- [ ] Alerts fire when backups or archiving fall behind.
