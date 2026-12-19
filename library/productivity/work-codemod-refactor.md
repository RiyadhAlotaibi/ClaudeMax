---
id: work-codemod-refactor
title: Multi-file refactors with ripgrep and codemods
category: productivity
tags: [refactor, codemod, jscodeshift, comby, ast-grep, ripgrep]
summary: Change code patterns across many files with structural tools (jscodeshift, comby, ast-grep) after mapping every call site with ripgrep.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Multi-file refactors with ripgrep and codemods

**Use when:** an API changes shape across a codebase (argument order, import path, deprecated function), too structural for plain search and replace.

## Quick start
```bash
# 1. Map the blast radius
rg -n "fetchUser\(" --type ts | wc -l
rg -n "fetchUser\(" --type ts -g '!**/*.test.ts' | head -20

# 2. Structural rewrite with ast-grep (understands syntax, ignores strings and comments)
npx @ast-grep/cli run -p 'fetchUser($ID, $OPTS)' -r 'fetchUser({ id: $ID, ...$OPTS })' -l ts src/          # preview
npx @ast-grep/cli run -p 'fetchUser($ID, $OPTS)' -r 'fetchUser({ id: $ID, ...$OPTS })' -l ts -U src/       # apply (ask first)

# 3. Verify
git diff --stat && npx tsc --noEmit && npm test
```

## comby (any language, bracket-aware)
```bash
comby 'log.warn(:[msg])' 'logger.warn(:[msg])' .py -d src -diff       # preview
comby 'log.warn(:[msg])' 'logger.warn(:[msg])' .py -d src -in-place   # (ask first)
```

## jscodeshift (full AST control for JS and TS)
```js
// rename-import.js  run: npx jscodeshift -t rename-import.js src --extensions=ts,tsx --parser=tsx --dry --print
export default function (file, api) {
  const j = api.jscodeshift;
  return j(file.source)
    .find(j.ImportDeclaration, { source: { value: '@old/ui' } })
    .forEach(p => { p.node.source.value = '@new/ui'; })
    .toSource({ quote: 'single' });
}
```
Remove `--dry --print` to write changes (ask first).

## Core moves
- Work on a clean branch: `git switch -c refactor/fetch-user`; commit before and after the codemod so the diff is reviewable on its own.
- Run the codemod on one directory first, review, then expand.
- Count before and after: the old pattern count should reach 0 (`rg -c`), and the new pattern count should match the old one.
- Leave edge cases (dynamic calls, spread arguments) as explicit TODO comments or fix them by hand; list them for the user.
- Run the formatter once at the end (`npx prettier --write` on changed files only: `git diff --name-only | xargs npx prettier --write`).
- For Python, `libcst` codemods; for Go, `gofmt -r 'a.Old(x) -> a.New(x)'`; for Java and C#, IDE refactorings are safest.

## Pitfalls
- Regex-only refactors that hit strings, comments and similarly named functions. Use structural tools for code.
- Mixing behavior changes into the refactor commit. Keep the codemod commit mechanical.
- Forgetting generated files and docs: check `README` and `docs/` with `rg` after the code change.

## Done when
- [ ] The old pattern count is 0 or every remainder is explained.
- [ ] Types, tests and lint pass.
- [ ] The refactor is a separate, reviewable commit.
