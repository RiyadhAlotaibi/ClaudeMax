---
id: api-aspnet-minimal
title: ASP.NET Core minimal APIs
category: backend
tags: [aspnet-core, csharp, dotnet, minimal-api, ef-core]
summary: Build fast C# APIs with .NET minimal APIs, route groups, validation, ProblemDetails, EF Core, JWT auth and the built-in rate limiter.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# ASP.NET Core minimal APIs

**Use when:** you want a high-performance C# backend with little ceremony, or your team already uses .NET for desktop and mobile apps.

## Quick start
```bash
dotnet new webapi -n ShopApi && cd ShopApi   # (ask first)
dotnet add package Microsoft.EntityFrameworkCore.Design && dotnet add package Npgsql.EntityFrameworkCore.PostgreSQL   # (ask first)
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer   # (ask first)
dotnet watch run
```
```csharp
// Program.cs
using System.ComponentModel.DataAnnotations;
using System.Security.Claims;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<ShopDb>(o => o.UseNpgsql(builder.Configuration.GetConnectionString("Db")));
builder.Services.AddProblemDetails();
builder.Services.AddValidation();                       // .NET 10 built-in DataAnnotations validation for minimal APIs
builder.Services.AddAuthentication().AddJwtBearer();   // reads Authentication:Schemes:Bearer from config
builder.Services.AddAuthorization();
builder.Services.AddRateLimiter(o => o.AddFixedWindowLimiter("api", l => { l.PermitLimit = 60; l.Window = TimeSpan.FromMinutes(1); }));
builder.Services.AddOpenApi();

var app = builder.Build();
app.UseExceptionHandler();
app.UseStatusCodePages();
app.UseAuthentication(); app.UseAuthorization(); app.UseRateLimiter();
app.MapOpenApi();

var orders = app.MapGroup("/v1/orders").RequireAuthorization().RequireRateLimiting("api").WithTags("Orders");

orders.MapGet("/{id}", async Task<Results<Ok<OrderDto>, NotFound>> (string id, ClaimsPrincipal user, ShopDb db) =>
{
    var o = await db.Orders.AsNoTracking()
        .Where(x => x.Id == id && x.CustomerId == user.FindFirstValue(ClaimTypes.NameIdentifier))
        .Select(x => new OrderDto(x.Id, x.Status, x.TotalHalalas)).FirstOrDefaultAsync();
    return o is null ? TypedResults.NotFound() : TypedResults.Ok(o);
});

orders.MapPost("/", async (CreateOrder req, ClaimsPrincipal user, OrderService svc) =>
{
    var dto = await svc.CreateAsync(user.FindFirstValue(ClaimTypes.NameIdentifier)!, req);
    return TypedResults.Created($"/v1/orders/{dto.Id}", dto);
});
app.Run();

public record CreateOrder([property: MinLength(1)] List<OrderItem> Items);
public record OrderItem([property: Required] string Sku, [property: Range(1, 100)] int Qty);
public record OrderDto(string Id, string Status, long TotalHalalas);
```
```bash
dotnet ef migrations add Orders && dotnet ef database update
dotnet publish -c Release -o out   # or: dotnet publish /t:PublishContainer
```

## Core moves
- `MapGroup` for shared prefix, auth, rate limits and tags; `TypedResults` gives accurate OpenAPI.
- `AddProblemDetails` + `UseExceptionHandler` return RFC 9457 errors automatically.
- EF Core: `AsNoTracking()` for reads, project to DTOs with `Select`, migrations in source control.
- Options pattern (`builder.Services.Configure<MoyasarOptions>(builder.Configuration.GetSection("Moyasar"))`) and user secrets in development (`dotnet user-secrets set Moyasar:SecretKey sk_test_x`).
- Health checks: `builder.Services.AddHealthChecks().AddNpgSql(conn)` and `app.MapHealthChecks("/healthz")`.
- Integration tests with `WebApplicationFactory<Program>` (add `public partial class Program {}`).
- On .NET 8 or 9 without built-in validation, use FluentValidation with an endpoint filter.

## Pitfalls
- Returning EF entities directly causes cycles and leaks columns; return DTO records.
- Sync over async (`.Result`, `.Wait()`) deadlocks and starves the thread pool.
- Forgetting `UseAuthentication` before `UseAuthorization` makes every request anonymous.

## Done when
- [ ] OpenAPI document reflects all endpoints and response types.
- [ ] Validation errors return 400 ProblemDetails with field errors.
- [ ] Integration tests pass with `WebApplicationFactory`.
- [ ] Secrets come from user-secrets locally and a vault or env vars in production.
