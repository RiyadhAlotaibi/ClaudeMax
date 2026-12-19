---
id: lang-purescript
title: PureScript
category: languages
tags: [purescript, functional, javascript, spago, halogen, types]
summary: Write strongly typed PureScript that compiles to JavaScript, with spago, Effect, Aff, row-typed records, FFI and spec tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PureScript

**Use when:** you want Haskell-style types in the browser or Node, building Halogen or React
frontends, or typed wrappers around existing JavaScript.

## Quick start
```bash
npm install -g purescript spago@next esbuild   # (ask first)
mkdir shop && cd shop && spago init
spago build && spago run && spago test
spago bundle --platform browser --outfile dist/app.js
spago install arrays maybe                      # (ask first)
```
```purescript
module Main where

import Prelude
import Data.Array (filter, sortWith)
import Data.Int (fromString)
import Data.Maybe (Maybe(..))
import Data.Traversable (for_)
import Effect (Effect)
import Effect.Console (log)

type Product = { name :: String, price :: Number }

parseQty :: String -> Maybe Int
parseQty s = case fromString s of
  Just n | n > 0 -> Just n
  _ -> Nothing

main :: Effect Unit
main = do
  let items = [ { name: "Oud", price: 250.0 }, { name: "Musk", price: 90.0 } ]
  for_ (sortWith _.price (filter (\p -> p.price > 100.0) items)) \p ->
    log (p.name <> ": " <> show p.price)
  log (show (parseQty "3"))
```

## Core moves
- Side effects live in `Effect`; async work in `Aff` (`launchAff_`).
- Records are row-typed: functions can accept `{ name :: String | r }` and ignore extra fields.
- `_.field` is shorthand accessor syntax: `sortWith _.price`.
- FFI: `foreign import formatSar :: Number -> String` with a matching `Main.js` ES module export.
- JSON with `argonaut` or `yoga-json`; decode at the boundary into typed records.
- UI with Halogen (pure components) or react-basic-hooks.
- Tests with `spec`: `it "rejects 0" do shouldEqual (parseQty "0") Nothing` inside a `describe` block.

## Pitfalls
- New spago (`spago.yaml`) and legacy spago (`spago.dhall`) differ; check which one the project uses.
- FFI files must be ES modules (`export const`), not CommonJS, since PureScript 0.15.
- PureScript is strict, not lazy; infinite structures need `Data.Lazy` or `Data.List.Lazy`.
- Orphan instances are compile errors; define instances with the type or the class.

## Done when
- [ ] `spago build` has no warnings and `spago test` passes.
- [ ] Bundle builds and runs in the target (browser or Node).
- [ ] FFI functions have typed signatures and tests.
