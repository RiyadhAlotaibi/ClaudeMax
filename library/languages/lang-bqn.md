---
id: lang-bqn
title: BQN
category: languages
tags: [bqn, array-programming, cbqn, functional, glyphs]
summary: Write modern array code in BQN with CBQN, role-by-case naming, folds, trains and blocks, using clean 0-based semantics.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# BQN

**Use when:** you want an APL-family language with a cleaner, more consistent design for data
transformation, algorithm experiments or competitive puzzles.

## Quick start
```bash
git clone https://github.com/dzaima/CBQN && cd CBQN && make      # (ask first)
./BQN                                                            # REPL: each line prints its result
./BQN shop.bqn                                                   # run a script
```
Also available in the browser at mlochbaum.github.io/BQN/try.html with a clickable glyph bar.

```bqn
prices ← 250‿90‿140
qty ← 2‿1‿3
+´ prices                  # 480
(prices > 100) / prices    # ⟨ 250 140 ⟩
+´ prices × qty            # 1010
Avg ← +´ ÷ ≠               # train: sum divided by length
Avg prices                 # 160
∨ prices                   # sort descending
/ prices > 100             # indices ⟨ 0 2 ⟩
Vat ← {1.15 × 𝕩}           # block function, 𝕩 is the right argument
Vat 100
! 480 = +´ prices          # assertion: errors unless the result is 1
```

## Core moves
- Case sets the syntactic role: `prices` is data, `Prices` a function, `_mod` a 1-modifier.
- Strands with `‿` or lists with `⟨ ⟩` build arrays; arrays are 0-indexed with no index-origin switch.
- Fold `´`, insert `˝`, scan `` ` ``, each `¨`, table `⌜` replace explicit loops.
- Blocks `{...}` with `𝕩` (right), `𝕨` (left), `𝕊` (self, for recursion); headers and guards `?` for cases.
- Trains (`+´ ÷ ≠`) for short tacit functions; switch to a block once a train needs a comment.
- System values (files, printing, timing) are names with a special prefix glyph; see the BQN docs "system" page.
- Assert with monadic `!` in scripts as a minimal test harness.

## Pitfalls
- Renaming `avg` to `Avg` changes how it parses; keep case consistent with intended role.
- Typing glyphs needs an editor keymap (BQN extensions for VS Code, Vim, Emacs) or the online pad.
- Running a script prints nothing unless you output explicitly; the REPL prints automatically.
- Ecosystem is small; check CBQN supports a system function before relying on it.

## Done when
- [ ] Script runs with CBQN and all `!` assertions pass.
- [ ] Names follow role-by-case rules.
- [ ] Non-obvious trains have a comment.
