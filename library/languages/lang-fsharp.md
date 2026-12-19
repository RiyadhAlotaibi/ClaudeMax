---
id: lang-fsharp
title: F#
category: languages
tags: [fsharp, dotnet, functional, type-providers, expecto, scripting]
summary: Write F# on .NET with discriminated unions, pipelines, Result-based errors, .fsx scripts and Expecto or xUnit tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# F#

**Use when:** domain modelling where illegal states must be unrepresentable, data scripting,
financial calculations, or functional code that still uses the whole .NET ecosystem.

## Quick start
```bash
winget install Microsoft.DotNet.SDK.8      # (ask first)  F# ships with the SDK
dotnet new console -lang "F#" -n Shop && cd Shop && dotnet run
dotnet fsi script.fsx                      # run a script
dotnet new xunit -lang "F#" -n Shop.Tests && dotnet test
```
```fsharp
type Payment =
    | Mada of last4: string
    | Card of brand: string
    | Cash

type Product = { Name: string; Price: decimal }

let describe = function
    | Mada l -> $"mada ****{l}"
    | Card b -> $"{b} card"
    | Cash -> "cash on delivery"

let parsePrice (s: string) : Result<decimal, string> =
    match System.Decimal.TryParse s with
    | true, v when v >= 0m -> Ok v
    | _ -> Error $"invalid price: {s}"

[ { Name = "Oud"; Price = 250m }; { Name = "Musk"; Price = 90m } ]
|> List.filter (fun p -> p.Price > 100m)
|> List.iter (fun p -> printfn "%-8s %8.2f" p.Name p.Price)

printfn "%s" (describe (Mada "4242"))
printfn "%A" (parsePrice "abc")
```

## Core moves
- Discriminated unions plus exhaustive `match`; the compiler warns on missed cases (make it an error).
- Records are immutable; update with `{ p with Price = 200m }`.
- Pipelines `|>` and composition `>>` keep data flow left to right.
- `Result<'T,'E>` and `Option` for errors; computation expressions (`result { }`, `task { }`) to chain them.
- File order matters in the `.fsproj`; a file can only use what is defined above it.
- `.fsx` scripts with `#r "nuget: FSharp.Data"` for quick data work.
- Tests with Expecto or xUnit + Unquote (`test <@ x = 3 @>`); format with Fantomas.

## Pitfalls
- Compilation order errors ("not defined") are usually file order in the project, not typos.
- Mixing `async { }` and `task { }`; use `task` when calling .NET APIs.
- Indentation is significant; tabs are rejected.
- Exceptions from .NET libraries still escape `Result` code; wrap at the boundary.

## Done when
- [ ] `dotnet build` with `<TreatWarningsAsErrors>true</TreatWarningsAsErrors>` passes.
- [ ] Every union `match` is exhaustive.
- [ ] Tests pass and Fantomas check is clean.
