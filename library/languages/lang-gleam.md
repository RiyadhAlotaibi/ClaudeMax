---
id: lang-gleam
title: Gleam
category: languages
tags: [gleam, beam, javascript, type-safe, functional]
summary: Write type-safe Gleam that runs on the BEAM or JavaScript, with custom types, Result, use expressions and gleeunit tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Gleam

**Use when:** you want Erlang/Elixir concurrency and ecosystem with a friendly static type
system, or one typed codebase that also compiles to JavaScript.

## Quick start
```bash
winget install Gleam.Gleam                  # (ask first)  needs Erlang/OTP for the BEAM target
gleam new shop && cd shop
gleam run && gleam test && gleam format
gleam add gleam_json                        # (ask first)
gleam run --target javascript
```
```gleam
import gleam/float
import gleam/int
import gleam/io
import gleam/list
import gleam/result

pub type Product {
  Product(name: String, price: Float)
}

pub type ShopError {
  InvalidQty(String)
}

pub fn parse_qty(s: String) -> Result(Int, ShopError) {
  int.parse(s)
  |> result.replace_error(InvalidQty(s))
}

pub fn main() {
  [Product("Oud", 250.0), Product("Musk", 90.0), Product("Amber", 140.0)]
  |> list.filter(fn(p) { p.price >. 100.0 })
  |> list.each(fn(p) { io.println(p.name <> ": " <> float.to_string(p.price)) })

  case parse_qty("3") {
    Ok(q) -> io.println("qty " <> int.to_string(q))
    Error(InvalidQty(s)) -> io.println("bad qty " <> s)
  }
}
```

## Core moves
- No null and no exceptions: absence is `Option`, failure is `Result`.
- `use` expressions flatten callback chains: `use x <- result.try(parse_qty(s))`.
- Int and Float operators are separate: `+` vs `+.`, `>` vs `>.`.
- Custom types plus exhaustive `case`; the compiler lists missing patterns.
- Concurrency on BEAM with `gleam/otp` actors and supervisors.
- Call Erlang or JS via `@external(erlang, "module", "fun")` with a typed signature.
- Tests in `test/` with gleeunit: functions ending in `_test`, using `should.equal` or `assert`.

## Pitfalls
- `let assert` crashes the process on mismatch; use it only where a crash is the right outcome.
- Externals are target-specific; code using an Erlang external will not build for JavaScript.
- Field access `p.name` only works for fields shared by every variant of the type.
- String concatenation is `<>`, not `+`.

## Done when
- [ ] `gleam test` and `gleam format --check` pass.
- [ ] Every target in `gleam.toml` builds.
- [ ] No `let assert` on external input.
