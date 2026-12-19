---
id: db-ef-core
title: Entity Framework Core
category: databases
tags: [ef-core, dotnet, csharp, orm, migrations, linq]
summary: Use EF Core well with migrations and idempotent scripts, no-tracking reads, split queries, bulk updates and query logging.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Entity Framework Core

**Use when:** a .NET application (ASP.NET Core, worker, desktop) accesses SQL Server, Postgres,
SQLite or MySQL through EF Core and needs correct modelling, migrations or performance work.

## Quick start
```bash
dotnet add package Microsoft.EntityFrameworkCore.SqlServer     # or Npgsql.EntityFrameworkCore.PostgreSQL (ask first)
dotnet add package Microsoft.EntityFrameworkCore.Design
dotnet tool install --global dotnet-ef                          # (ask first)
dotnet ef migrations add Init
dotnet ef database update                                       # dev database (ask first)
```
```csharp
public class ShopDb(DbContextOptions<ShopDb> o) : DbContext(o)
{
    public DbSet<Order> Orders => Set<Order>();
    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<Order>().Property(x => x.Total).HasPrecision(12, 2);
        b.Entity<Order>().HasIndex(x => new { x.CustomerId, x.CreatedAt });
        b.Entity<Order>().HasQueryFilter(x => x.DeletedAt == null);
    }
}
builder.Services.AddDbContextPool<ShopDb>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("Shop")));
```

## Core moves
- Read only queries: `.AsNoTracking()` and project to DTOs with `.Select(...)`.
- Several collection `Include`s cause a cartesian explosion; add `.AsSplitQuery()`.
- Set based writes without loading entities (EF Core 7+):
  `await db.Orders.Where(o => o.Status == "stale").ExecuteUpdateAsync(s => s.SetProperty(o => o.Status, "archived"));`
- See the SQL: `query.ToQueryString()` or `o.LogTo(Console.WriteLine, LogLevel.Information)`
  in development.
- Production deploys use `dotnet ef migrations script --idempotent -o migrate.sql` reviewed by a
  human, or a migration bundle (`dotnet ef migrations bundle`), not `Database.Migrate()` at startup
  across many instances.
- Optimistic concurrency: `[Timestamp] public byte[] RowVersion { get; set; }` on SQL Server,
  catch `DbUpdateConcurrencyException`.
- Keep `DbContext` short lived (per request); `AddDbContextPool` reuses instances cheaply.

## Pitfalls
- Calling `.ToList()` before `.Where()` pulls whole tables into memory.
- `EnsureCreated()` bypasses migrations; never mix it with `Migrate()`.
- Lazy loading proxies hide N+1 queries; prefer explicit `Include` or projections.
- Global query filters (soft delete, tenant) are skipped by raw SQL; use
  `IgnoreQueryFilters()` only on purpose.
- `decimal` without precision gets a provider default and a warning; always configure it.

## Done when
- [ ] All schema changes are migrations in source control with a reviewed SQL script.
- [ ] Read paths use `AsNoTracking` or projections.
- [ ] Logged SQL for key endpoints shows no N+1 or cartesian explosion.
- [ ] Concurrency tokens protect entities edited by several users.
