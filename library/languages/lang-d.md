---
id: lang-d
title: D
category: languages
tags: [d, dlang, dub, ldc, ranges, systems]
summary: Write D with dub, ranges, UFCS and built-in unittest blocks, then compile with LDC for C++-class speed or betterC for no runtime.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# D

**Use when:** maintaining D code, writing fast tools with a GC by default and `@nogc` where it
matters, or calling C/C++ libraries with minimal glue.

## Quick start
```bash
winget install dlang.dmd                    # (ask first)  or install LDC for optimized builds
dub init shop && cd shop
dub run                                     # build and run
dub test                                    # runs every unittest block
dub build -b release --compiler=ldc2
rdmd script.d                               # run a single file like a script
```
```d
import std.stdio, std.algorithm, std.array;

struct Product { string name; double price; }

void main() @safe
{
    auto items = [Product("Oud", 250), Product("Musk", 90), Product("Amber", 140)];
    auto pricey = items.filter!(p => p.price > 100).array;
    pricey.sort!((a, b) => a.price < b.price);
    foreach (p; pricey)
        writefln("%-8s %8.2f SAR", p.name, p.price);
}

unittest
{
    assert([1, 2, 3].sum == 6);
}
```

## Core moves
- Ranges are lazy pipelines; call `.array` only when you need storage.
- UFCS lets you chain free functions: `data.map!(x => x * 2).filter!(x => x > 3)`.
- Mark code `@safe` (or put `@safe:` at module top) to forbid unchecked pointer tricks.
- `@nogc nothrow` on hot paths; `-betterC` for kernels and WebAssembly without druntime.
- `scope(exit)` and `scope(failure)` give deterministic cleanup.
- Compile-time function evaluation and `static if` replace most template metaprogramming hacks.
- Call C directly: `extern(C) int puts(const char*);` with no binding generator.
- Use LDC (`ldc2 -O3 -release`) for production; DMD for fast compile during development.

## Pitfalls
- `class` is a reference type (GC heap), `struct` a value type; pick structs for small data.
- Lazy ranges re-evaluate on each iteration; cache with `.array` or `.cache` if the source is costly.
- Mixing GC-allocated memory into C code that keeps the pointer can let the GC free it; use `GC.addRoot`.
- `string` is immutable `char[]`; use `std.array.appender` to build strings in loops.

## Done when
- [ ] `dub test` passes.
- [ ] Hot paths marked `@nogc` or profiled with `--profile=gc`.
- [ ] Release built with LDC and dependencies pinned in `dub.selections.json`.
