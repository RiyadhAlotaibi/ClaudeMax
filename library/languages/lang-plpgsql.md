---
id: lang-plpgsql
title: PL/pgSQL
category: languages
tags: [plpgsql, postgresql, stored-procedures, triggers, functions, pgtap]
summary: Write safe PostgreSQL functions, procedures and triggers in PL/pgSQL with format() quoting, proper errors and pgTAP tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PL/pgSQL

**Use when:** business logic, triggers, audit trails or batch jobs must run inside PostgreSQL (including Supabase), or an existing function needs a fix.

## Quick start
```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f functions.sql
psql "$DATABASE_URL" -c '\df+ public.*'          # list functions
psql "$DATABASE_URL" -c 'CREATE EXTENSION IF NOT EXISTS plpgsql_check'   # (ask first) changes the DB
pg_prove -d mydb tests/*.sql                       # pgTAP tests
```

## Snippet
```sql
CREATE OR REPLACE FUNCTION place_order(p_customer bigint, p_product bigint, p_qty int)
RETURNS bigint
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
DECLARE
    v_stock int;
    v_order bigint;
BEGIN
    IF p_qty <= 0 THEN
        RAISE EXCEPTION 'quantity must be positive, got %', p_qty USING ERRCODE = '22023';
    END IF;

    SELECT stock INTO v_stock FROM products WHERE id = p_product FOR UPDATE;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'product % not found', p_product USING ERRCODE = 'P0002';
    END IF;
    IF v_stock < p_qty THEN
        RAISE EXCEPTION 'insufficient stock: % < %', v_stock, p_qty;
    END IF;

    UPDATE products SET stock = stock - p_qty WHERE id = p_product;
    INSERT INTO orders (customer_id, product_id, qty)
    VALUES (p_customer, p_product, p_qty)
    RETURNING id INTO v_order;
    RETURN v_order;
END;
$$;

-- dynamic SQL done safely
CREATE OR REPLACE FUNCTION count_rows(p_table text) RETURNS bigint LANGUAGE plpgsql AS $$
DECLARE n bigint;
BEGIN
    EXECUTE format('SELECT count(*) FROM %I', p_table) INTO n;
    RETURN n;
END $$;
```

## Core moves
- `SELECT ... INTO` plus `IF NOT FOUND` for single-row lookups; `INTO STRICT` raises if zero or many rows.
- Dynamic SQL only via `EXECUTE format('... %I ... %L', ident, literal)` or `EXECUTE '...' USING $1`.
- `RAISE EXCEPTION ... USING ERRCODE` for typed errors; `RAISE NOTICE` for debugging.
- Use `FOR UPDATE` row locks to avoid races on stock and balances.
- Triggers: `CREATE TRIGGER t BEFORE UPDATE ON x FOR EACH ROW EXECUTE FUNCTION fn();` and return `NEW` (or `NULL` to skip).
- `PROCEDURE` (PG 11+) can `COMMIT` inside; functions cannot.
- Prefer set-based SQL inside the function over row-by-row loops.

## Pitfalls
- `SECURITY DEFINER` without `SET search_path` lets callers hijack objects; always pin `search_path`.
- Concatenating identifiers into `EXECUTE` is SQL injection; use `%I` and `%L`.
- An `EXCEPTION` block creates a subtransaction per call; avoid it in tight loops.
- Errors inside triggers abort the whole statement; keep trigger logic small and predictable.
- Replacing a function changes behaviour for every caller instantly; ship it in a migration with tests.

## Done when
- [ ] `plpgsql_check_function('place_order(bigint,bigint,int)')` reports no issues.
- [ ] pgTAP tests cover success, not-found and insufficient-stock paths.
- [ ] No string-built SQL outside `format()` with `%I`/`%L`.
- [ ] Function is created by a versioned migration, not by hand on production.
