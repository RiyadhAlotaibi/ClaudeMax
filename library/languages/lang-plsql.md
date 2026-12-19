---
id: lang-plsql
title: PL/SQL
category: languages
tags: [plsql, oracle, packages, bulk-collect, utplsql, sqlcl]
summary: Write efficient, safe Oracle PL/SQL packages with bind variables, BULK COLLECT and FORALL, proper exceptions and utPLSQL tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PL/SQL

**Use when:** maintaining or writing Oracle Database packages, procedures, triggers or batch jobs (including Oracle APEX and EBS customisations).

## Quick start
```bash
sql user@//localhost:1521/FREEPDB1 @install.sql       # SQLcl (Java) runs scripts like SQL*Plus
sqlplus -L user@//localhost:1521/FREEPDB1 @install.sql
docker run -d -p 1521:1521 -e ORACLE_PASSWORD=<choose> gvenzl/oracle-free   # (ask first) local DB
```
Inside a session: `SET SERVEROUTPUT ON`, `SHOW ERRORS PACKAGE BODY shop_api`, `WHENEVER SQLERROR EXIT FAILURE`.

## Snippet
```sql
CREATE OR REPLACE PACKAGE shop_api AS
  e_no_stock EXCEPTION;
  PRAGMA EXCEPTION_INIT(e_no_stock, -20010);
  PROCEDURE reprice(p_category IN VARCHAR2, p_pct IN NUMBER);
END shop_api;
/
CREATE OR REPLACE PACKAGE BODY shop_api AS
  PROCEDURE reprice(p_category IN VARCHAR2, p_pct IN NUMBER) IS
    TYPE t_ids IS TABLE OF products.id%TYPE;
    l_ids t_ids;
    CURSOR c IS SELECT id FROM products WHERE category = p_category;
  BEGIN
    IF p_pct NOT BETWEEN -50 AND 50 THEN
      RAISE_APPLICATION_ERROR(-20001, 'pct out of range: ' || p_pct);
    END IF;
    OPEN c;
    LOOP
      FETCH c BULK COLLECT INTO l_ids LIMIT 1000;
      EXIT WHEN l_ids.COUNT = 0;
      FORALL i IN 1 .. l_ids.COUNT
        UPDATE products SET price = ROUND(price * (1 + p_pct / 100), 2)
        WHERE id = l_ids(i);
    END LOOP;
    CLOSE c;
  EXCEPTION
    WHEN OTHERS THEN
      IF c%ISOPEN THEN CLOSE c; END IF;
      log_pkg.error(SQLERRM, DBMS_UTILITY.FORMAT_ERROR_BACKTRACE);
      RAISE;
  END reprice;
END shop_api;
/
```

## Core moves
- Group related code in packages (spec plus body); keep the spec small and stable.
- Anchor types to columns: `products.price%TYPE`, `products%ROWTYPE`.
- Batch row work with `BULK COLLECT ... LIMIT n` and `FORALL` to cut context switches.
- Static SQL binds variables automatically; dynamic SQL uses `EXECUTE IMMEDIATE '...' USING l_val` and `DBMS_ASSERT.SQL_OBJECT_NAME` for identifiers.
- Custom errors with `RAISE_APPLICATION_ERROR(-20000 .. -20999, msg)`; log with `FORMAT_ERROR_BACKTRACE` then `RAISE`.
- Tests with utPLSQL: `--%suite`, `--%test` annotations, run with `exec ut.run('test_shop_api')`.
- Leave transaction control to the caller unless the procedure is a top-level job.

## Pitfalls
- `WHEN OTHERS THEN NULL` hides every error; log and re-raise.
- Row-by-row loops with single `UPDATE` statements are 10x to 100x slower than `FORALL` or a single set-based `UPDATE`.
- Row-level triggers that query their own table raise ORA-04091 (mutating table); use compound triggers.
- In Oracle an empty string `''` is `NULL`, so `x = ''` is never true.
- DDL (`CREATE`, `ALTER`, `TRUNCATE`) commits implicitly, ending the caller's transaction.

## Done when
- [ ] Package compiles with no errors (`SHOW ERRORS` empty) and `PLSQL_WARNINGS='ENABLE:ALL'` reviewed.
- [ ] utPLSQL tests pass for normal and error paths.
- [ ] No concatenated dynamic SQL with user input.
- [ ] Install script runs with `WHENEVER SQLERROR EXIT FAILURE` and is rerunnable.
