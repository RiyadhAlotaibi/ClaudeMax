---
id: qa-static-typing-adoption
title: Static Typing Adoption
category: quality
tags: [typescript, mypy, pyright, gradual-typing]
summary: Introduce TypeScript strict mode or Python type checking (mypy, pyright) gradually into an existing codebase without stopping feature work.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Static Typing Adoption

**Use when:** A JavaScript or Python codebase suffers from runtime type errors, risky refactors or unclear data shapes.

## Quick start
```json
// tsconfig.json for gradual migration
{ "compilerOptions": {
    "allowJs": true, "checkJs": false, "strict": true, "noUncheckedIndexedAccess": true,
    "noEmit": true, "skipLibCheck": true, "module": "nodenext", "target": "es2022" },
  "include": ["src"] }
```
```toml
# pyproject.toml: strict for new code, lenient for legacy
[tool.mypy]
python_version = "3.12"
strict = true
[[tool.mypy.overrides]]
module = ["legacy.*"]
ignore_errors = true
```

## Core moves
- Type-check in CI from day one, even if the scope is small: `tsc --noEmit`, `mypy .`, `pyright`.
- Migrate file by file: rename `.js` to `.ts` (or add `// @ts-check`), starting with leaf modules and shared utilities.
- Type the boundaries first: API responses, DB models, function signatures of public modules.
- Validate external data at runtime and derive types from the schema (`z.infer<typeof Order>`, pydantic models).
- Ban new `any`: `@typescript-eslint/no-explicit-any`; in Python, `disallow_untyped_defs` for new packages.
- Track progress with a metric: count of `@ts-expect-error`/`any` or mypy errors per week (`type-coverage` tool for TS).
- Use `unknown` plus narrowing instead of `any`; discriminated unions for states (`{ status: 'paid', paidAt: Date }`).
- Add types for untyped dependencies via `@types/*` packages or local `.d.ts` / stub files.

## Pitfalls
- Turning on strict for the whole legacy codebase at once creates thousands of errors and a stalled migration.
- Casting with `as` to silence errors hides real bugs; fix the type or validate.
- Types that lie about runtime data from APIs; validate at the edge.
- `skipLibCheck: false` on big projects slows builds with little gain.

## Done when
- [ ] Type check runs in CI and blocks merges.
- [ ] New code is fully typed under strict settings.
- [ ] External inputs are validated with schemas that produce types.
- [ ] `any` count trends down release over release.
