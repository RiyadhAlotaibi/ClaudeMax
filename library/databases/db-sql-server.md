---
id: db-sql-server
title: Microsoft SQL Server
category: databases
tags: [mssql, t-sql, query-store, rcsi, azure-sql, dotnet]
summary: Operate SQL Server and Azure SQL with Query Store, RCSI, good indexing, Arabic collations and reliable backups.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Microsoft SQL Server

**Use when:** a .NET or enterprise system runs on SQL Server 2019/2022 or Azure SQL and needs
setup, tuning or a performance investigation.

## Quick start
```bash
# local instance (ask first); pick your own strong password
docker run -d --name mssql -e ACCEPT_EULA=Y -e "MSSQL_SA_PASSWORD=<StrongPass!1>" \
  -p 1433:1433 mcr.microsoft.com/mssql/server:2022-latest
sqlcmd -S localhost -U sa -P "<StrongPass!1>" -C
```
```sql
CREATE DATABASE Shop COLLATE Arabic_100_CI_AS;
ALTER DATABASE Shop SET READ_COMMITTED_SNAPSHOT ON WITH ROLLBACK IMMEDIATE; -- (ask first)
ALTER DATABASE Shop SET QUERY_STORE = ON;
```

## Core moves
- Use `NVARCHAR` for any human text (Arabic needs Unicode); `VARCHAR` only for codes.
- Read Committed Snapshot Isolation removes most reader and writer blocking; turn it on for new
  OLTP databases instead of sprinkling `WITH (NOLOCK)`.
- Query Store keeps plan history; force a known good plan from the "Regressed Queries" report.
- Every table gets a clustered index, usually a narrow ever increasing key (`BIGINT IDENTITY`).
- Covering indexes: `CREATE INDEX IX_Order_Customer ON dbo.[Order](CustomerId)
  INCLUDE (Total, CreatedAt);`
- Measure with `SET STATISTICS IO, TIME ON;` and compare logical reads before and after.
- Top CPU queries: query `sys.dm_exec_query_stats` joined to `sys.dm_exec_sql_text`.
- Maintenance: schedule Ola Hallengren's IndexOptimize and DatabaseIntegrityCheck (ask first).
- Backups: FULL recovery model, then `BACKUP DATABASE Shop TO DISK='D:\bk\Shop.bak'
  WITH COMPRESSION, CHECKSUM;` plus log backups every 15 minutes.

## Pitfalls
- `NOLOCK` reads uncommitted, duplicated or missing rows; it is not a speed switch.
- Parameter sniffing: one plan cached for an atypical value. Fix with Query Store plan forcing,
  `OPTION (RECOMPILE)` on rare queries, or better indexes.
- Missing index DMVs (`sys.dm_db_missing_index_details`) are hints, not orders; merge them.
- FULL recovery without log backups grows the log until the disk fills.
- Implicit conversion (`NVARCHAR` param against a `VARCHAR` column) forces scans; match types.

## Done when
- [ ] RCSI and Query Store are on for the database.
- [ ] Text columns holding Arabic are `NVARCHAR` with an Arabic or `_100_` collation.
- [ ] Top 10 queries by CPU have been reviewed with actual execution plans.
- [ ] Full, differential and log backups run, and `RESTORE VERIFYONLY` passes.
- [ ] App login is not `sa` and has only the roles it needs.
