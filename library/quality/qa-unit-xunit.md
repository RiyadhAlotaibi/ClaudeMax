---
id: qa-unit-xunit
title: Unit Testing .NET with xUnit
category: quality
tags: [csharp, dotnet, xunit, nsubstitute]
summary: Test C# and .NET code with xUnit facts and theories, NSubstitute or Moq, FluentAssertions alternatives, and coverlet coverage.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Unit Testing .NET with xUnit

**Use when:** Writing tests for C#, ASP.NET Core, WPF or Windows tools.

## Quick start
```bash
dotnet new xunit -n Shop.Tests            # (ask first)
dotnet add Shop.Tests reference Shop
dotnet add Shop.Tests package NSubstitute # (ask first)
dotnet test --collect:"XPlat Code Coverage"
```
```csharp
public class PriceTests
{
    [Theory]
    [InlineData(100, 115)]
    [InlineData(9.99, 11.49)]
    public void WithVat_AddsFifteenPercent(decimal net, decimal gross) =>
        Assert.Equal(gross, Price.WithVat(net));

    [Fact]
    public void WithVat_Negative_Throws() =>
        Assert.Throws<ArgumentOutOfRangeException>(() => Price.WithVat(-1m));
}
```

## Core moves
- `[Fact]` for single cases, `[Theory]` with `[InlineData]`, `[MemberData]` or `[ClassData]` for tables.
- A new class instance is created per test: use the constructor for setup and `IDisposable`/`IAsyncLifetime` for teardown.
- Shared expensive setup: `IClassFixture<T>` per class, `ICollectionFixture<T>` across classes.
- Mock interfaces with NSubstitute: `var repo = Substitute.For<IOrderRepo>(); repo.Get(1).Returns(order); repo.Received(1).Save(Arg.Any<Order>());`.
- Inject `TimeProvider` (.NET 8+) and use `FakeTimeProvider` from Microsoft.Extensions.TimeProvider.Testing.
- ASP.NET Core integration: `WebApplicationFactory<Program>` with `CreateClient()`.
- Filter: `dotnet test --filter "FullyQualifiedName~Price"`; log output via `ITestOutputHelper`.

## Pitfalls
- `decimal` values cannot be attribute arguments directly in older versions; InlineData passes doubles that convert, so check precision or use MemberData.
- `async void` tests are not awaited; use `async Task`.
- Static state shared across parallel test collections causes flakes.
- Over-mocking EF Core DbContext; use SQLite in-memory or Testcontainers instead (qa-integration-testcontainers).

## Done when
- [ ] `dotnet test` passes in Release and Debug.
- [ ] Coverage collected via coverlet and published in CI.
- [ ] No `async void` tests.
- [ ] Time and external services are abstracted.
