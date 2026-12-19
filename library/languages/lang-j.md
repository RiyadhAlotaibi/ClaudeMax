---
id: lang-j
title: J
category: languages
tags: [j, jsoftware, array-programming, tacit, ascii, data]
summary: Write ASCII array programs in J with verbs, adverbs, forks and hooks, run scripts with jconsole and test with assert.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# J

**Use when:** you want APL-style array power using only ASCII, for data analysis, quick numeric
experiments, puzzle solving or teaching tacit programming.

## Quick start
```bash
# download J 9.x from jsoftware.com and run its installer (ask first)
jconsole shop.ijs                # on some systems the binary is named ijconsole to avoid Java's jconsole
jqt                              # Qt IDE with a session window
```
```j
NB. shop.ijs
prices =: 250 90 140
qty =: 2 1 3
echo +/ prices                 NB. 480
echo (prices > 100) # prices   NB. 250 140
echo +/ prices * qty           NB. 1010
mean =: +/ % #                 NB. fork: (sum) divided by (count)
echo mean prices               NB. 160
echo \:~ prices                NB. sort descending
echo I. prices > 100           NB. indices 0 2
vat =: 3 : '1.15 * y'          NB. explicit verb, y is the right argument
echo vat 100
assert 480 = +/ prices
exit 0
```

## Core moves
- Parts of speech: nouns (data), verbs (functions), adverbs (`/` insert, `~` reflex), conjunctions (`@`, `&`, `"`).
- Evaluation is right to left; a fork `(f g h) y` means `(f y) g (h y)`, a hook `(f g) y` means `y f (g y)`.
- Rank (`"`) controls which cells a verb applies to: `+/"1 matrix` sums each row.
- `=:` assigns globally, `=.` locally inside explicit definitions.
- Explicit definitions (`3 : '...'` or `{{ ... }}` in J9) are easier to read; convert to tacit only when it stays clear.
- `load 'csv'` and `readcsv` for files; `install 'github:...'` for addons via pacman (ask first).
- Quick tests with `assert` lines at the end of each script.

## Pitfalls
- Negative numbers use underscore: `_5`, not `-5` (which is negate applied to 5).
- Long tacit trains become unreadable; name sub-verbs.
- Index origin is 0, unlike APL's default of 1.
- J versions changed the direct-definition syntax; `{{ }}` needs J 9.02 or newer.

## Done when
- [ ] Script runs with `jconsole` and exits cleanly with `exit 0`.
- [ ] Every verb has an `assert` on known input.
- [ ] Tacit definitions have a comment saying what they compute.
