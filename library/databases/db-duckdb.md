---
id: db-duckdb
title: DuckDB
category: databases
tags: [duckdb, olap, parquet, csv, in-process, analytics]
summary: Analyze CSV, Parquet and JSON files in place with DuckDB from the CLI, Python or Node, and export clean Parquet.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# DuckDB

**Use when:** you need fast analytical SQL over local or S3 files, notebooks, report pipelines
or a quick data check, without running a database server.

## Quick start
```bash
pip install duckdb                 # or the duckdb CLI binary (ask first)
duckdb analytics.duckdb
```
```sql
-- query files directly, schema is inferred
SELECT store, sum(total) AS revenue
FROM read_csv('exports/orders_*.csv')
GROUP BY ALL ORDER BY revenue DESC;

SUMMARIZE SELECT * FROM 'data/events/*.parquet';

COPY (SELECT * FROM read_csv('exports/orders_*.csv'))
TO 'clean/orders.parquet' (FORMAT parquet, COMPRESSION zstd);
```
```python
import duckdb
df = duckdb.sql("SELECT * FROM 'clean/orders.parquet' WHERE total > 500").df()
```

## Core moves
- Files are tables: `FROM 'x.parquet'`, `read_csv`, `read_json`, globs like `*.parquet`, and
  hive partitions with `hive_partitioning = true`.
- `GROUP BY ALL` and `ORDER BY ALL` save typing in exploratory queries.
- Convert CSV to Parquet once; later queries read only the columns they need and run far faster.
- S3 or HTTPS: `INSTALL httpfs; LOAD httpfs;` then create a secret with
  `CREATE SECRET (TYPE s3, PROVIDER credential_chain);` instead of pasting keys.
- Join live Postgres data: `INSTALL postgres; ATTACH 'dbname=shop host=localhost' AS pg (TYPE postgres, READ_ONLY);`
- Set limits on shared machines: `SET memory_limit = '4GB'; SET threads = 4;`
- Python: DuckDB can query a pandas or Polars DataFrame by its variable name.
- Use `EXPLAIN ANALYZE` to see operator timings.

## Pitfalls
- A database file can be opened by one read write process at a time; other processes must open
  it read only.
- Not an OLTP database: many small concurrent writes from a web app belong in Postgres or SQLite.
- CSV sniffing can guess wrong types on dirty files; pass `types = {'phone': 'VARCHAR'}` so
  Saudi phone numbers keep their leading zero.
- Timestamps without zone from CSV are naive; cast with `AT TIME ZONE 'Asia/Riyadh'` when needed.

## Done when
- [ ] Raw inputs are converted to typed Parquet with a reproducible SQL script.
- [ ] Queries read Parquet, not CSV, for repeated reporting.
- [ ] Secrets come from a credential chain, not literals in scripts.
- [ ] Results feed the report or dashboard with row counts checked against the source.
