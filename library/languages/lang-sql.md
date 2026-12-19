---
id: lang-sql
title: ANSI SQL
category: languages
tags: [sql, ansi, queries, joins, window-functions, cte]
summary: Write correct, portable, fast ANSI SQL: joins, CTEs, window functions, NULL logic, parameters and EXPLAIN-driven tuning.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# ANSI SQL

**Use when:** writing queries or schema that should work across engines (PostgreSQL, MySQL 8, SQL Server, Oracle, SQLite), or reviewing SQL for correctness. Engine-specific procedural code lives in `lang-plpgsql`, `lang-tsql`, `lang-plsql`.

## Quick start
```bash
sqlite3 :memory: < demo.sql                 # quick local check of portable SQL
pip install sqlfluff                        # (ask first)
sqlfluff lint queries/ --dialect ansi
sqlfluff fix queries/ --dialect postgres
```

## Snippet
```sql
-- Top 3 products by revenue per category for 2026, with share of category total
WITH sales AS (
    SELECT p.category, p.name, SUM(oi.qty * oi.unit_price) AS revenue
    FROM order_items oi
    JOIN orders   o ON o.id = oi.order_id
    JOIN products p ON p.id = oi.product_id
    WHERE o.status = 'paid'
      AND o.created_at >= DATE '2026-01-01'
      AND o.created_at <  DATE '2027-01-01'
    GROUP BY p.category, p.name
),
ranked AS (
    SELECT category, name, revenue,
           RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rnk,
           revenue * 100.0 / SUM(revenue) OVER (PARTITION BY category) AS pct
    FROM sales
)
SELECT category, name, revenue, ROUND(pct, 1) AS pct
FROM ranked
WHERE rnk <= 3
ORDER BY category, rnk;
```

## Core moves
- Logical order: `FROM`/`JOIN`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, then `FETCH FIRST n ROWS ONLY` / `LIMIT`.
- Name every column; avoid `SELECT *` in application code.
- Use CTEs (`WITH`) for readable steps and window functions (`ROW_NUMBER`, `RANK`, `LAG`, `SUM() OVER`) instead of self-joins.
- Half-open date ranges (`>= start AND < next`) are index-friendly and timezone-safe.
- Application code sends values as bind parameters (`?`, `$1`, `:name`), never string concatenation.
- Check plans with `EXPLAIN` (`EXPLAIN ANALYZE` in PostgreSQL) and index columns used in `WHERE`, `JOIN` and `ORDER BY`.
- Wrap multi-statement changes in a transaction: `BEGIN; ... COMMIT;`.

## Pitfalls
- `NULL = NULL` is unknown; use `IS NULL` / `IS NOT DISTINCT FROM`, and `NOT IN (subquery)` returns nothing if the subquery has a NULL (use `NOT EXISTS`).
- `COUNT(col)` skips NULLs while `COUNT(*)` does not.
- Functions on indexed columns (`WHERE YEAR(created_at) = 2026`) prevent index use; rewrite as a range.
- A join that multiplies rows inflates `SUM`; aggregate before joining or check row counts.
- `UPDATE` or `DELETE` without `WHERE` hits every row; run the `SELECT` with the same `WHERE` first and confirm (ask first).

## Done when
- [ ] Query returns correct results on a small hand-checked dataset, including NULL cases.
- [ ] `EXPLAIN` shows index use on large tables, no unexpected full scans.
- [ ] All user values are bound parameters.
- [ ] `sqlfluff lint` is clean for the target dialect.
