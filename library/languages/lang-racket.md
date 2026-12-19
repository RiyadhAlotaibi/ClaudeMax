---
id: lang-racket
title: Racket
category: languages
tags: [racket, lisp, scheme, dsl, contracts, rackunit, typed-racket]
summary: Build Racket programs and DSLs with #lang, structs, contracts, for loops, rackunit test submodules, raco and Typed Racket.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Racket

**Use when:** teaching programming (HtDP), building domain-specific languages with `#lang`,
scripting, or writing small web apps and tools with batteries included.

## Quick start
```bash
winget install Racket.Racket                  # (ask first)  includes DrRacket IDE
racket shop.rkt
raco test shop.rkt
raco exe shop.rkt && raco distribute dist shop
raco pkg install gregor                       # (ask first)
```
```racket
#lang racket/base
(require racket/contract racket/list racket/format)

(struct product (name price) #:transparent)

(define items
  (list (product "Oud" 250) (product "Musk" 90) (product "Amber" 140)))

(define/contract (total xs)
  (-> (listof product?) exact-nonnegative-integer?)
  (for/sum ([p (in-list xs)]) (product-price p)))

(define (expensive xs)
  (for/list ([p (in-list xs)] #:when (> (product-price p) 100))
    (product-name p)))

(module+ main
  (printf "Total: ~a SAR\n" (~r (total items) #:precision 2))
  (displayln (expensive items)))

(module+ test
  (require rackunit)
  (check-equal? (total items) 480)
  (check-equal? (expensive items) '("Oud" "Amber")))
```

## Core moves
- Start files with `#lang racket/base` for fast startup; `#lang racket` loads much more.
- `struct` with `#:transparent` for printable, comparable data.
- `for/list`, `for/sum`, `for/hash`, `for/fold` with `in-list`/`in-range` for fast iteration.
- Contracts (`define/contract`, `provide (contract-out ...)`) guard module boundaries with blame.
- `module+ test` and `module+ main` keep tests and entry points in the same file.
- Typed Racket (`#lang typed/racket`) for gradual static types on stable modules.
- Build DSLs with `syntax-parse` macros and a custom `#lang` reader.

## Pitfalls
- Pairs from `cons` are immutable; `set-car!` does not exist (use `mcons` or boxes).
- Forgetting `in-list` in `for` makes iteration generic and slower.
- Contracts on hot inner functions add overhead; keep them at module boundaries.
- Mixing Racket and R7RS Scheme code; they are related but not compatible.

## Done when
- [ ] `raco test` passes for every module.
- [ ] Public functions are provided with contracts.
- [ ] `raco make` compiles with no errors.
