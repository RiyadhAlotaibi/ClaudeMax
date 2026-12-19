---
id: lang-vbnet
title: VB.NET
category: languages
tags: [vbnet, visual-basic, dotnet, winforms, windows, linq]
summary: Build and modernize VB.NET apps on .NET 8 with Option Strict, Async/Await, LINQ and WinForms, and migrate off .NET Framework.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# VB.NET

**Use when:** maintaining business WinForms or WPF apps written in Visual Basic, porting them
from .NET Framework 4.x to .NET 8, or adding features without a rewrite to C#.

## Quick start
```bash
winget install Microsoft.DotNet.SDK.8      # (ask first)
dotnet new console -lang VB -n Shop && cd Shop && dotnet run
dotnet new winforms -lang VB -n ShopDesk
dotnet new xunit -lang VB -n Shop.Tests && dotnet test
```
```vbnet
Option Strict On
Option Explicit On
Imports System.Net.Http

Module Program
    Public Class Product
        Public Property Name As String
        Public Property Price As Decimal
    End Class

    Sub Main()
        RunAsync().GetAwaiter().GetResult()   ' VB has no Async Main
    End Sub

    Async Function RunAsync() As Task
        Dim items As New List(Of Product) From {
            New Product With {.Name = "Oud", .Price = 250D},
            New Product With {.Name = "Musk", .Price = 90D}
        }
        Dim pricey = From p In items Where p.Price > 100D Order By p.Name Select p
        For Each p In pricey
            Console.WriteLine($"{p.Name,-8} {p.Price,8:N2} SAR")
        Next
        Using http As New HttpClient With {.Timeout = TimeSpan.FromSeconds(10)}
            Dim body = Await http.GetStringAsync("https://example.com")
            Console.WriteLine(body.Length)
        End Using
    End Function
End Module
```

## Core moves
- Put `Option Strict On` and `Option Explicit On` in the project (`<OptionStrict>On</OptionStrict>`); it catches late binding and narrowing bugs.
- `AndAlso`/`OrElse` short-circuit; `And`/`Or` evaluate both sides.
- `Async`/`Await` for I/O; keep WinForms event handlers `Async Sub` only at the top level.
- `Using` blocks for connections, files and HttpClient wrappers.
- Parameterized SQL: `cmd.Parameters.AddWithValue("@id", id)`; never concatenate user input.
- Migrate with the .NET Upgrade Assistant: `dotnet tool install -g upgrade-assistant` (ask first).
- VB can reference any C# library, so new code can live in a C# project in the same solution.

## Pitfalls
- `Option Strict Off` legacy code hides runtime cast failures; turn it on file by file.
- Arrays declared `Dim a(5)` have 6 elements (upper bound, not length).
- `On Error Resume Next` from VB6 ports swallows every error; replace with `Try ... Catch`.
- Modern .NET does not support VB in new UI stacks like MAUI; WinForms and WPF only.

## Done when
- [ ] Project builds on .NET 8 with Option Strict On and no warnings.
- [ ] No string-concatenated SQL remains.
- [ ] Tests pass with `dotnet test`.
