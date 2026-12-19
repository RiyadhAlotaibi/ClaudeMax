---
id: lang-scheme
title: Scheme
category: languages
tags: [scheme, lisp, r7rs, guile, chez, chicken, functional]
summary: Write portable R7RS Scheme on Chez, Guile or CHICKEN with tail recursion, named let, SRFIs, hygienic macros and SRFI-64 tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Scheme

**Use when:** studying SICP, scripting GNU tools with Guile, building fast native code with Chez
or CHICKEN, or writing small interpreters and DSLs.

## Quick start
```bash
sudo apt install guile-3.0 chezscheme chicken-bin    # (ask first)
guile shop.scm
scheme --script shop.ss                               # Chez Scheme
csc -O3 shop.scm -o shop && ./shop                    # CHICKEN compiles to C
```
```scheme
(import (scheme base) (scheme write))   ; R7RS; Guile 3 needs --r7rs or (use-modules) equivalents

(define-record-type product
  (make-product name price)
  product?
  (name product-name)
  (price product-price))

(define items
  (list (make-product "Oud" 250) (make-product "Musk" 90) (make-product "Amber" 140)))

(define (total xs)
  (let loop ((xs xs) (acc 0))           ; named let: a tail-recursive loop
    (if (null? xs)
        acc
        (loop (cdr xs) (+ acc (product-price (car xs)))))))

(define-syntax unless-empty
  (syntax-rules ()
    ((_ xs body ...) (if (null? xs) #f (begin body ...)))))

(display (total items)) (newline)
(unless-empty items (display "cart has items") (newline))
```

## Core moves
- Write loops as tail calls (named `let`, `do`); every conforming Scheme runs them in constant stack.
- R7RS-small (`define-record-type`, `import`, libraries) is the portable baseline.
- Use SRFIs for common needs: SRFI 1 (lists), SRFI 13/130 (strings), SRFI 69 (hash tables), SRFI 64 (tests).
- Hygienic macros with `syntax-rules`; reach for `syntax-case` only when needed.
- Pick the implementation by goal: Chez for speed, Guile for GNU scripting, CHICKEN for C interop and eggs, Racket for teaching.
- Tests with SRFI 64: `(test-begin "shop") (test-equal 480 (total items)) (test-end "shop")`.

## Pitfalls
- Implementations differ in module systems and libraries; state the target Scheme in the README.
- `eq?` on numbers and strings is unreliable; use `eqv?` for numbers and `equal?` for structures.
- Mutating quoted literals (`(set-car! '(1 2) 9)`) is an error in most implementations.
- Non-tail recursion over long lists can blow the stack on some implementations; accumulate instead.

## Done when
- [ ] Code runs on the stated implementation and version.
- [ ] SRFI 64 tests pass.
- [ ] All loops over input data are tail-recursive.
