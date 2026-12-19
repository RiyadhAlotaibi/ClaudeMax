---
id: lang-apl
title: APL
category: languages
tags: [apl, dyalog, array-programming, finance, data, glyphs]
summary: Write concise array code in Dyalog APL with primitives, dfns, trains and Link-managed source files, and avoid right-to-left surprises.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# APL

**Use when:** analysing tabular or numeric data with very little code, maintaining APL systems in
finance or insurance, or prototyping algorithms as array transformations.

## Quick start
- Try instantly at tryapl.org, or install Dyalog APL from dyalog.com (ask first; free for non-commercial use).
- Type glyphs with the backtick prefix in RIDE or the Dyalog IDE (for example backtick then `r` gives the assignment arrow).
- Keep source in text files with Link: `]Link.Create # ./src`, so code goes into git.

```apl
prices ← 250 90 140
qty    ← 2 1 3
+/prices                  ⍝ 480
(prices>100)/prices       ⍝ 250 140
+/prices×qty              ⍝ 1010
prices×1.15               ⍝ add 15 percent VAT
avg ← {(+/⍵)÷≢⍵}          ⍝ dfn: ⍵ is the right argument
avg prices                ⍝ 160
mean ← +/÷≢               ⍝ the same as a tacit train (fork)
prices[⍒prices]           ⍝ sort descending: 250 140 90
⍸prices>100               ⍝ indices where true: 1 3
names ← 'Oud' 'Musk' 'Amber'
names[⍸prices>100]        ⍝ nested result: Oud Amber
```

## Core moves
- Think in whole arrays: replace loops with primitives (`+/`, `×`, `⍴`, `⍳`, `⌽`, `⍉`).
- Expressions evaluate right to left with no operator precedence.
- dfns (`{...}`) with `⍺` left and `⍵` right arguments; guards with `:` for conditions.
- Trains (`+/÷≢`) build functions without naming arguments; use them for short, clear idioms.
- Key operator `⌸` groups data like SQL GROUP BY: `ids {+/⍵}⌸ amounts`.
- Test with simple assertion functions or Dyalog's `]Test` tooling run from Link-loaded namespaces.

## Pitfalls
- `2×3+4` is `14`, not `10`; parenthesize when in doubt.
- Index origin `⎕IO` is 1 by default; many teams set `⎕IO←0`. State it at the top of every namespace.
- Strings are character vectors; a list of strings is a nested array, so use `⊂` and `⊃` deliberately.
- Very dense one-liners are hard to review; name intermediate results and comment with `⍝`.

## Done when
- [ ] Code lives in text files via Link and is committed.
- [ ] `⎕IO` and `⎕ML` settings are explicit.
- [ ] Every function has at least one assertion test on known data.
