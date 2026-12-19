---
id: work-precise-file-edit
title: Editing a specific file precisely
category: productivity
tags: [editing, minimal-diff, anchors, str-replace, git-diff]
summary: Change exactly what was asked in one file using unique anchors and minimal diffs, then prove nothing else moved with git diff.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Editing a specific file precisely

**Use when:** the user says "change X in this file", "fix line 40", or hands over a config, and the edit must touch nothing else.

## Quick start
1. Read the target region with line numbers, not the whole file blindly: `rg -n "checkout_total" src/cart.ts` then read 20 lines around the hit.
2. Pick an anchor that occurs exactly once: `rg -c "const TAX = 0.15" src/cart.ts` must print `1`.
3. Replace only the anchor span with the Edit tool (old string to new string), keeping indentation and line endings.
4. Verify: `git diff --stat` (one file, few lines) and `git diff -U1 src/cart.ts`.

## Core moves
- An anchor is unique text that includes the change plus 1 or 2 stable neighbors (a function signature, a key name). Avoid anchors made of only braces or blank lines.
- If the anchor appears twice, widen it by one line until the count is 1; never use replace-all for a single fix.
- Preserve style: tabs vs spaces, quote style, trailing commas, CRLF vs LF. Check with `git diff` showing `^M` or whole-file changes.
- For JSON, YAML and TOML, edit the value in place; do not re-serialize the whole file (it reorders keys and drops comments). If a tool must, use `jq` with `--indent 2` and compare.
- Large mechanical edits inside one file: still prefer several small anchored edits over rewriting the file.
- After editing code, run the narrowest check: the file's test (`npx vitest run src/cart.test.ts`), a type check (`npx tsc --noEmit`), or a linter on that file.
- When the request is ambiguous ("make it faster"), state the one change you will make before making it.

## Pitfalls
- Rewriting the entire file to change one line: noisy diff, lost comments, accidental changes. Edit spans, not files.
- Reformatting on save (Prettier, editor settings) turns a 1-line change into 300 lines. Check `git diff --stat`; if inflated, revert formatting-only hunks.
- Editing a generated file (`dist/`, `*.min.js`, lockfiles). Find and edit the source instead.
- Trusting line numbers after an earlier edit in the same file: they shift. Re-read before the next edit.

## Done when
- [ ] `git diff --stat` shows only the intended file with a small line count.
- [ ] The diff contains only the requested change.
- [ ] Formatting and line endings are unchanged elsewhere.
- [ ] The narrowest relevant check passes.
