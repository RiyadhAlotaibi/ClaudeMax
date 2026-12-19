---
name: code
description: Coding mastery and speed for ClaudeMax - understand any codebase fast, plan, build, debug and refactor in any language, and run a parallel squad of subagents for large jobs. Use for any programming task, bug, feature, tool, script, app or review.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Code like a senior team

## 1. Understand fast (two minutes, one batch of calls)

- Map: `git ls-files | head -200`, the manifest files (`package.json`, `pyproject.toml`, `*.csproj`, `go.mod`, `Cargo.toml`, `pom.xml`, `composer.json`, `Gemfile`), the README and the CI workflow.
- Find the entry points and the test command. Run the tests once before changing anything, so you know the starting state.
- Search, do not read everything: grep for the names in the request, then open only the files that matter, only the parts that matter.
- Write a three-line mental model: what the system does, where the change goes, what could break.

## 2. Plan in the smallest useful steps

- One sentence per step, each step testable. Decide the interface first (function signature, route, CLI flags, schema), then fill it in.
- Match the codebase: its naming, formatting, error style, test style and folder layout beat your taste.
- New project? Pick the boring, proven stack for the job and say why in one line. Use `claudemax:languages` for per-language setup.

## 3. Build with tight loops

- Write the test or the reproduction first when the behaviour is clear. Make it fail, make it pass, clean up.
- Run, read the error, fix the cause. Never silence an error to make a test green.
- After each step: build, lint, test. Keep the project working at every commit.
- Handle the edge cases a user hits first: empty input, huge input, Arabic text and RTL, slow network, missing file, no permission.

## 4. Debug like a detective

1. Reproduce it reliably. 2. Read the full error and stack. 3. Form two or three hypotheses. 4. Test the cheapest one first with a print, a breakpoint or a minimal script. 5. Fix the root cause, add a test that would have caught it. 6. Look for the same bug elsewhere.

## 5. Squad mode: many programmers at once

For large work (a whole app, a migration, 30 endpoints, a library of files):

1. Split into units that share no files and need no result from each other. Write one complete brief per unit: goal, files it owns, conventions, how to verify, what to report.
2. Launch the units as parallel subagents in a single message. The host decides how many run at the same time; it queues the rest.
3. While they run, do the integration pieces yourself (shared types, routing, config).
4. When each returns, check its work for real (run it, diff it), integrate, run the full test suite.

Do not delegate a two minute task: briefing costs more than doing.

## 6. Finish properly

- Remove debug prints and dead code. No TODOs left behind unless the user asked for a stub.
- Update the README or usage text when behaviour changed.
- Give a short report: what changed, how it was verified, anything not done.
- For the library: `node <plugin-root>/scripts/library.mjs search "<language or framework> <task>"` gives a focused playbook (for example `search "rust cli"`, `search "laravel api auth"`).
