---
id: lang-raku
title: Raku
category: languages
tags: [raku, perl6, grammars, gradual-typing, rakudo, zef]
summary: Write Raku with gradual types, classes, grammars for parsing, Rat arithmetic, junctions, hyper operators, zef modules and Test.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Raku

**Use when:** parsing structured text with grammars, writing expressive scripts and CLIs, or
prototyping with exact rational arithmetic and built-in concurrency.

## Quick start
```bash
winget install Rakudo.Rakudo                   # (ask first)  or rakubrew; zef ships with Rakudo Star
raku shop.raku
zef install JSON::Fast                         # (ask first)
zef test .                                     # or: prove6 -l t/
```
```raku
class Product {
    has Str $.name is required;
    has Rat $.price is required;
}

my @items = Product.new(name => 'Oud',  price => 250.0),
            Product.new(name => 'Musk', price => 90.0);

.say for @items.grep(*.price > 100).map(*.name);
say [+] @items>>.price;                         # 340 via reduction and hyper method call
say 0.1 + 0.2 == 0.3;                           # True: decimals are exact Rats

grammar Order {
    token TOP  { <qty> \s* 'x' \s* <item> }
    token qty  { \d+ }
    token item { \w+ }
}
with Order.parse('3 x oud') -> $m {
    say "qty={$m<qty>} item={$m<item>}";
}

sub MAIN(Str $file, Int :$limit = 10) {        # automatic CLI: raku shop.raku data.csv --limit=5
    .say for $file.IO.lines.head($limit);
}
```

## Core moves
- `sub MAIN` signatures generate the command-line interface and usage message for free.
- Gradual typing: add `Str`, `Int`, `Rat` and subsets (`subset Qty of Int where * > 0`) where it helps.
- Grammars plus action classes turn text into data structures cleanly.
- Exact `Rat` arithmetic by default; use `FatRat` for unlimited precision.
- Concurrency: `start { }` returns a Promise, `await` collects; `hyper`/`race` parallelize sequences.
- Junctions: `if $x == any(1, 2, 3)`.
- Tests with `use Test; plan 2; is total(@items), 340, 'total';` in `t/*.rakutest`.

## Pitfalls
- Startup time is noticeable; avoid Raku for tiny scripts called thousands of times.
- Perl 5 habits break: string concat is `~`, method calls use `.`, sigils stay constant (`@a[0]`).
- `has $.x` is read-only from outside; add `is rw` or write methods.
- Module names on zef can differ from CPAN; check the ecosystem at raku.land.

## Done when
- [ ] `zef test .` passes.
- [ ] Public subs have typed signatures.
- [ ] `META6.json` lists dependencies with versions.
