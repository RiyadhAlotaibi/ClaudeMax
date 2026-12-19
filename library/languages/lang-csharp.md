---
id: lang-csharp
title: C#
category: languages
tags: [csharp, dotnet, aspnet, linq, async, nuget, xunit]
summary: Build .NET 8+ apps in C# with the dotnet CLI, async/await, LINQ, nullable types, records and xUnit tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# C#

**Use when:** building Windows tools, ASP.NET Core APIs, Unity games, WPF/WinUI/MAUI apps or
background services on .NET.

## Quick start
```bash
winget install Microsoft.DotNet.SDK.8      # (ask first)
dotnet new console -n Shop && cd Shop
dotnet add package System.CommandLine --prerelease   # (ask first)
dotnet run
dotnet new xunit -n Shop.Tests && dotnet test
```
```csharp
using System.Net.Http.Json;

public record Product(string Name, decimal Price);

var products = new List<Product> { new("Oud", 250m), new("Musk", 90m) };
var expensive = products.Where(p => p.Price > 100).OrderBy(p => p.Name).ToList();
Console.WriteLine(string.Join(", ", expensive.Select(p => $"{p.Name}: {p.Price:N2} SAR")));

using var http = new HttpClient { Timeout = TimeSpan.FromSeconds(10) };
var todo = await http.GetFromJsonAsync<Todo>("https://jsonplaceholder.typicode.com/todos/1");
Console.WriteLine(todo?.Title);

public record Todo(int Id, string Title, bool Completed);
```

## Core moves
- Enable `<Nullable>enable</Nullable>` and `<TreatWarningsAsErrors>true</TreatWarningsAsErrors>` in the `.csproj`.
- Use `record` for immutable data, `required` and `init` properties for DTOs.
- `async`/`await` all the way down; pass `CancellationToken` through every async method.
- Use `decimal` for money, never `double`.
- Reuse `HttpClient` (via `IHttpClientFactory` in ASP.NET Core); do not create one per request.
- Dependency injection: `builder.Services.AddScoped<IRepo, Repo>()`.
- Publish a single file: `dotnet publish -c Release -r win-x64 --self-contained -p:PublishSingleFile=true`.
- Format and analyze: `dotnet format` and built-in Roslyn analyzers.

## Pitfalls
- `.Result` or `.Wait()` on a Task deadlocks UI and old ASP.NET contexts; await instead.
- `async void` swallows exceptions; only use it for event handlers.
- Multiple enumeration of an `IEnumerable` re-runs the query; call `.ToList()` once.
- Forgetting `using`/`await using` on streams and DB connections leaks handles.
- String concatenation in loops; use `StringBuilder` or `string.Join`.

## Done when
- [ ] `dotnet build` is warning-free with nullable enabled.
- [ ] `dotnet test` passes.
- [ ] No sync-over-async calls remain (`.Result`, `.Wait()`).
- [ ] Release publish produces a runnable artifact.
