---
id: lang-idris
title: Idris
category: languages
tags: [idris, idris2, dependent-types, functional, totality, proofs]
summary: Use Idris 2 dependent types to encode invariants like vector lengths and state machines in types, with totality checking and pack.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Idris

**Use when:** exploring type-driven development, encoding protocols or state machines in types,
or teaching dependent types with a general-purpose language.

## Quick start
```bash
# install pack from github.com/stefan-hoeck/idris2-pack (ask first); it builds Idris 2 on Chez Scheme
pack new bin shop && cd shop
pack build shop.ipkg && pack run shop.ipkg
idris2 src/Main.idr                       # REPL: :t, :doc, :exec main
```
```idris
module Main

import Data.Vect

%default total

data Product = MkProduct String Double

price : Product -> Double
price (MkProduct _ p) = p

-- The type guarantees both vectors have the same length.
lineTotals : Vect n Double -> Vect n Nat -> Vect n Double
lineTotals = zipWith (\p, q => p * cast q)

safeHead : Vect (S n) a -> a
safeHead (x :: _) = x

data CartState = Open | Paid

data Cart : CartState -> Type where
  NewCart : Cart Open
  Pay : Cart Open -> Cart Paid      -- cannot pay a cart twice

main : IO ()
main = do
  let totals = lineTotals [250.0, 90.0] [2, 1]
  printLn (sum totals)
  printLn (safeHead totals)
```

## Core moves
- `%default total` at the top: the checker rejects non-terminating or non-covering functions.
- Index types by values (`Vect n a`, `Cart Paid`) so invalid calls fail to compile.
- Use holes (`?todo`) and the REPL (`:t ?todo`) to let the compiler tell you what to write next.
- Linear types (`(1 x : a)`) model resources used exactly once, like file handles.
- Erase compile-time-only arguments with quantity `0` so they cost nothing at runtime.
- Packages are `.ipkg` files; pack pins a consistent package collection.
- Backends: Chez Scheme (default, fast), Racket, JavaScript (`--cg node`).

## Pitfalls
- Idris 1 tutorials do not compile in Idris 2 (different syntax and libraries).
- Heavy type-level computation makes type checking slow; keep indices simple.
- `believe_me` and `assert_total` silence the checker; every use is a proof you owe.
- The library ecosystem is small; check pack's collection before designing around a package.

## Done when
- [ ] Module builds with `%default total` and no `assert_total` in core logic.
- [ ] No holes (`?name`) remain.
- [ ] Invariants that matter are expressed in types, not comments.
