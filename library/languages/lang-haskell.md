---
id: lang-haskell
title: Haskell
category: languages
tags: [haskell, functional, ghc, cabal, stack, types, quickcheck]
summary: Write Haskell with GHCup, cabal, strong types, Maybe and Either, Text, strict folds, hspec and QuickCheck property tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Haskell

**Use when:** building compilers, parsers, financial or correctness-critical backends, or code
where types should document and enforce the design.

## Quick start
```bash
curl --proto '=https' --tlsv1.2 -sSf https://get-ghcup.haskell.org | sh   # (ask first)  installs ghc, cabal, HLS
cabal init --exe shop && cd shop
cabal run && cabal test && cabal repl
cabal freeze                                 # pin dependency versions
```
```haskell
{-# LANGUAGE OverloadedStrings #-}
module Main (main) where

import Data.List (foldl', sortOn)
import qualified Data.Text as T
import qualified Data.Text.IO as TIO
import Text.Read (readMaybe)

data Product = Product { name :: T.Text, price :: Double } deriving (Show, Eq)

parseQty :: String -> Either String Int
parseQty s = case readMaybe s of
  Just n | n > 0 -> Right n
  _              -> Left ("invalid quantity: " <> s)

total :: [Product] -> Double
total = foldl' (\acc p -> acc + price p) 0

main :: IO ()
main = do
  let items = [Product "Oud" 250, Product "Musk" 90, Product "Amber" 140]
  mapM_ (TIO.putStrLn . name) (sortOn price (filter ((> 100) . price) items))
  print (total items)
  print (parseQty "3", parseQty "x")
```

## Core moves
- Model with algebraic data types; make illegal states unrepresentable.
- `Maybe` and `Either` for failure; `mapM`, `traverse` and `do` notation to chain them.
- `Text` (text package) instead of `String`, `ByteString` for binary data.
- Use strict folds (`foldl'`) and `{-# LANGUAGE StrictData #-}` for accumulating data.
- Add explicit type signatures to every top-level function.
- Tests: hspec for examples, QuickCheck for properties (`prop_reverse xs = reverse (reverse xs) == xs`).
- Tooling: HLS in the editor, `hlint .`, `fourmolu -i` or `ormolu` for formatting.

## Pitfalls
- Space leaks from laziness (lazy `foldl`, lazy state); use strict versions and profile with `+RTS -s`.
- Partial functions (`head`, `fromJust`, `!!`) crash at runtime; pattern match instead.
- Dependency conflicts; pin a Stackage snapshot or commit `cabal.project.freeze`.
- Orphan instances cause surprising behavior; define instances next to the type or the class.

## Done when
- [ ] `cabal build` with `-Wall` has no warnings and `cabal test` passes.
- [ ] `hlint` suggestions reviewed.
- [ ] Dependencies frozen.
