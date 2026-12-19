---
id: lang-tsql
title: T-SQL
category: languages
tags: [tsql, sql-server, azure-sql, stored-procedures, sqlcmd, mssql]
summary: Write robust T-SQL for SQL Server and Azure SQL: XACT_ABORT, TRY/CATCH with THROW, sp_executesql, set-based logic and tSQLt.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# T-SQL

**Use when:** writing stored procedures, queries, jobs or migrations for Microsoft SQL Server or Azure SQL Database.

## Quick start
```bash
# (ask first) install go-sqlcmd: winget install sqlcmd   /   brew install sqlcmd
sqlcmd -S localhost -d Shop -E -b -i procs.sql          # -E Windows auth, -b exit on error
sqlcmd -S localhost -d Shop -Q "SELECT @@VERSION"
docker run -e ACCEPT_EULA=Y -e MSSQL_SA_PASSWORD=<choose> -p 1433:1433 mcr.microsoft.com/mssql/server:2022-latest   # (ask first) local test server
```

## Snippet
```sql
CREATE OR ALTER PROCEDURE dbo.PlaceOrder
    @CustomerId int,
    @ProductId  int,
    @Qty        int,
    @OrderId    int OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;           -- any runtime error rolls back the transaction

    IF @Qty <= 0
        THROW 50001, N'Quantity must be positive.', 1;

    BEGIN TRY
        BEGIN TRANSACTION;

        UPDATE dbo.Products WITH (UPDLOCK, ROWLOCK)
        SET Stock = Stock - @Qty
        WHERE Id = @ProductId AND Stock >= @Qty;

        IF @@ROWCOUNT = 0
            THROW 50002, N'Product missing or insufficient stock.', 1;

        INSERT dbo.Orders (CustomerId, ProductId, Qty)
        VALUES (@CustomerId, @ProductId, @Qty);
        SET @OrderId = SCOPE_IDENTITY();

        COMMIT;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK;
        THROW;                   -- rethrow original error
    END CATCH
END;
GO

-- parameterised dynamic SQL
DECLARE @sql nvarchar(max) = N'SELECT Id, Name FROM dbo.Products WHERE Category = @cat';
EXEC sys.sp_executesql @sql, N'@cat nvarchar(50)', @cat = N'عطور';
```

## Core moves
- Start procedures with `SET NOCOUNT ON; SET XACT_ABORT ON;`.
- Error handling: `BEGIN TRY ... END TRY BEGIN CATCH ... THROW; END CATCH`, not `@@ERROR` checks.
- Dynamic SQL through `sp_executesql` with typed parameters; wrap identifiers with `QUOTENAME()`.
- `OUTPUT inserted.*` returns changed rows without a second query.
- Use `nvarchar` and `N'...'` literals for Arabic and any Unicode text.
- Temp tables `#t` for large intermediate sets (statistics), table variables only for tiny ones.
- Check plans with `SET STATISTICS IO, TIME ON` and the actual execution plan in SSMS or Azure Data Studio.

## Pitfalls
- `WITH (NOLOCK)` reads uncommitted and even duplicated or missing rows; use snapshot isolation (RCSI) instead.
- Parameter sniffing gives one bad cached plan for all values; consider `OPTION (RECOMPILE)` or `OPTIMIZE FOR` on skewed queries.
- Implicit conversions (`varchar` column compared to `nvarchar` parameter) kill index seeks; match types.
- `MERGE` has known concurrency and trigger bugs; prefer separate `UPDATE` and `INSERT` with proper locking.
- Schema changes and data fixes on production run inside a reviewed script with a rollback plan (ask first).

## Done when
- [ ] Script runs with `sqlcmd -b` and returns a non-zero exit code on any error.
- [ ] tSQLt tests (or scripted asserts) cover the happy path and each `THROW`.
- [ ] No string-concatenated SQL with user values.
- [ ] Execution plan reviewed for scans on large tables.
