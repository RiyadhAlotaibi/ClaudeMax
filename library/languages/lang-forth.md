---
id: lang-forth
title: Forth
category: languages
tags: [forth, gforth, stack, embedded, interactive, minimal]
summary: Write stack-based Forth with Gforth or on microcontrollers, define words with clear stack comments, and test interactively.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Forth

**Use when:** bringing up tiny embedded systems (Mecrisp, FlashForth on MSP430, STM32, AVR),
writing bootstrapped interpreters, or exploring stack-based language design.

## Quick start
```bash
sudo apt install gforth                       # (ask first)  Windows: gforth installer from gnu.org
gforth                                        # interactive: type words, see "ok"
gforth shop.fs -e bye                         # run a file and exit
```
```forth
\ prices in halalas, integers only
: sar ( halalas -- )  100 /mod 0 .r [char] . emit
                      dup 10 < if [char] 0 emit then 0 .r ."  SAR" ;
: vat ( n -- n' )     115 100 */ ;              \ */ uses a double-width intermediate
: total ( a1 .. an n -- sum )  0 swap 0 ?do + loop ;

variable stock
3 stock !
: sell ( -- )  stock @ 0> if -1 stock +! ." sold" else ." sold out" then cr ;

create prices 25000 , 9000 , 14000 ,
: price@ ( i -- n )  cells prices + @ ;

25000 9000 14000 3 total dup sar cr vat sar cr
sell sell sell sell
1 price@ .
```

## Core moves
- Every word gets a stack comment `( inputs -- outputs )`; keep words 1 to 3 lines long.
- Check the stack at the REPL with `.s` after each new word.
- `variable`, `constant`, `value`/`to`, `create ... ,` and `allot` for data.
- Use `*/` for scaled arithmetic (multiply then divide with a double intermediate) instead of floats.
- Control flow: `if else then`, `?do loop` (skips when count is zero), `begin until`, `begin while repeat`.
- Test with the Hayes tester: `T{ 2 3 + -> 5 }T` (Forth 2012 test suite style).
- On microcontrollers, compile to flash (`compiletoflash` in Mecrisp) only after testing in RAM.

## Pitfalls
- Stack imbalance (a word leaves an extra item) causes bugs far away; test each word in isolation.
- `do loop` with start equal to limit runs about 2^32 times; use `?do`.
- Dialects differ (ANS, Forth 2012, Mecrisp, SwiftForth); check word names like `0>` and `/mod` exist.
- Integer overflow wraps silently; choose cell size (16 or 32 bit) deliberately on small chips.

## Done when
- [ ] Every word has a stack comment and a test.
- [ ] `.s` shows an empty stack after running the program.
- [ ] Code loads cleanly on the target Forth with no "undefined word" errors.
