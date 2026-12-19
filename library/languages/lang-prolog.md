---
id: lang-prolog
title: Prolog
category: languages
tags: [prolog, logic, swi-prolog, clpfd, dcg, rules]
summary: Solve rule-based, search and constraint problems in SWI-Prolog with facts, rules, findall, clpfd, DCG parsers and plunit tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Prolog

**Use when:** expressing rules (pricing, eligibility, access policies), solving puzzles and
scheduling with constraints, writing parsers with DCGs, or teaching logic programming.

## Quick start
```bash
winget install SWI-Prolog.SWI-Prolog         # (ask first)
swipl shop.pl                                 # load and open the REPL, then ?- run_tests.
swipl -g main -t halt shop.pl                 # run main/0 non-interactively
```
```prolog
:- use_module(library(clpfd)).
:- use_module(library(plunit)).

product(oud, 250).
product(musk, 90).
product(amber, 140).

expensive(Name) :- product(Name, Price), Price > 100.

cart_total(Items, Total) :-
    findall(P, (member(I, Items), product(I, P)), Prices),
    sum_list(Prices, Total).

% clpfd: which quantities of oud and musk spend exactly 520 SAR?
budget(Q1, Q2) :- [Q1, Q2] ins 0..10, 250*Q1 + 90*Q2 #= 520, label([Q1, Q2]).

% DCG: parse "3 x oud"
order(Q, Item) --> digits(Ds), " x ", word(Cs), { number_codes(Q, Ds), atom_codes(Item, Cs) }.
digits([D|T]) --> [D], { code_type(D, digit) }, ( digits(T) ; { T = [] } ).
word([C|T]) --> [C], { code_type(C, alpha) }, ( word(T) ; { T = [] } ).

main :- cart_total([oud, musk], T), format("Total: ~w SAR~n", [T]).

:- begin_tests(shop).
test(total) :- cart_total([oud, amber], 390).
test(budget, Q1-Q2 == 1-3) :- budget(Q1, Q2).
:- end_tests(shop).
```

## Core moves
- Think in relations: a predicate should work in several directions when possible.
- `findall/3`, `aggregate_all(count, Goal, N)` and `forall/2` for collecting and checking solutions.
- Use `library(clpfd)` (`#=`, `ins`, `label`) for integer arithmetic that also runs backwards.
- DCGs (`-->`) with `phrase/2` for parsing: `string_codes("3 x oud", Cs), phrase(order(Q, I), Cs)`.
- Run `?- trace.` or `?- gtrace.` to step through resolution.
- Tests with plunit `begin_tests/end_tests`; run `run_tests.`.

## Pitfalls
- `X = 1 + 2` unifies a term; use `X is 1 + 2` or clpfd `X #= 1 + 2` to compute.
- Left recursion (`path(X,Y) :- path(X,Z), edge(Z,Y).`) loops forever; put the base fact first or use tabling (`:- table path/2.`).
- Cuts (`!`) remove solutions silently; prefer `if -> then ; else` and keep cuts green.
- Double-quoted text is a string in SWI-Prolog 7+, code lists elsewhere; set `double_quotes` explicitly when porting.

## Done when
- [ ] `run_tests.` passes with no warnings about choice points left open.
- [ ] Main predicates are documented with mode comments (`%! cart_total(+Items, -Total)`).
- [ ] No singleton-variable warnings on load.
