---
id: lang-nim
title: Nim
category: languages
tags: [nim, systems, compiled, macros, nimble, orc]
summary: Write Python-looking Nim that compiles to fast C, C++ or JS, with nimble packages, ORC memory management and unittest.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Nim

**Use when:** you want Python-like syntax with native speed and small binaries, need to compile
the same code to C and JavaScript, or want powerful compile-time macros.

## Quick start
```bash
curl https://nim-lang.org/choosenim/init.sh -sSf | sh     # (ask first)  Windows: scoop install nim
nimble init shop && cd shop
nim c -r src/shop.nim                    # debug build and run
nim c -d:release --opt:speed src/shop.nim
nimble test                              # runs tests/t*.nim
```
```nim
import std/[strformat, sequtils, algorithm, tables]

type Product = object
  name: string
  price: float

let items = @[Product(name: "Oud", price: 250.0),
              Product(name: "Musk", price: 90.0),
              Product(name: "Amber", price: 140.0)]

for p in items.filterIt(it.price > 100).sortedByIt(it.price):
  echo &"{p.name:<8} {p.price:>8.2f} SAR"

var stock = initTable[string, int]()
stock["Oud"] = 3
echo stock.getOrDefault("Musk", 0)
```

## Core moves
- Nim 2 uses ORC (`--mm:orc`) by default: deterministic destruction plus a cycle collector.
- `let` for immutable, `var` for mutable, `const` for compile-time values.
- Procs use UFCS: `items.len` equals `len(items)`; chain freely.
- Templates and macros generate code at compile time; reach for a template before a macro.
- Backends: `nim c` (C), `nim cpp`, `nim js -d:release app.nim` for the browser.
- Export to C: `proc add(a, b: cint): cint {.exportc, dynlib.}`; build with `--app:lib`.
- Tests: `import std/unittest` with `suite` and `test` blocks; `check` shows both values on failure.
- Format with `nph` or `nimpretty`.

## Pitfalls
- Identifiers are style-insensitive (`fooBar == foo_bar`) except the first letter; grep with that in mind.
- `seq` and `string` have value semantics; assigning copies unless moved, so pass `var` params to mutate.
- Release builds keep checks; `-d:danger` drops them, only use it after profiling.
- Exceptions are tracked: mark APIs with `{.raises: [].}` to catch unexpected throws at compile time.

## Done when
- [ ] `nimble test` passes.
- [ ] Release build runs with `-d:release` and no compiler warnings you did not read.
- [ ] Dependencies declared in the `.nimble` file with versions.
