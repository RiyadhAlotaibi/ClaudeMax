---
id: qa-lint-format-setup
title: Linting and Formatting Setup
category: quality
tags: [eslint, ruff, prettier, pre-commit]
summary: Set up ESLint flat config, Prettier and Ruff with editor format-on-save, pre-commit hooks and CI checks so style never reaches review.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Linting and Formatting Setup

**Use when:** Starting a JS/TS or Python project, migrating from `.eslintrc` to flat config, or ending style debates in code review.

## Quick start
```js
// eslint.config.js  (ESLint 9 flat config)
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';
export default tseslint.config(
  { ignores: ['dist/**', 'coverage/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  { languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } } },
  { rules: { 'no-console': ['warn', { allow: ['warn', 'error'] }], '@typescript-eslint/no-floating-promises': 'error' } },
  prettier,
);
```
```toml
# pyproject.toml
[tool.ruff]
line-length = 100
target-version = "py312"
[tool.ruff.lint]
select = ["E", "F", "I", "B", "UP", "S", "T10", "SIM"]
```

## Core moves
- Formatter decides style (Prettier, `ruff format`, `dotnet format`, `gofmt`); linter catches bugs. Turn off lint style rules that conflict (`eslint-config-prettier`).
- Install (ask first): `npm i -D eslint @eslint/js typescript-eslint prettier eslint-config-prettier`; `pip install ruff`.
- Scripts: `"lint": "eslint ."`, `"format": "prettier --write ."`, `"format:check": "prettier --check ."`; Python: `ruff check --fix .` and `ruff format .`.
- Pre-commit on staged files only: husky + lint-staged (`"*.{ts,tsx}": ["eslint --fix", "prettier --write"]`) or the pre-commit framework with `ruff-pre-commit`.
- CI runs the check variants (`--check`, `ruff check`, `eslint --max-warnings 0`) and fails on any issue.
- Editor: VS Code `"editor.formatOnSave": true` and `.editorconfig` for indent and line endings (`end_of_line = lf`).
- Adopt on legacy code in one formatting commit, then add its hash to `.git-blame-ignore-revs`.
- High-value lint rules: `no-floating-promises`, `eqeqeq`, `react-hooks/exhaustive-deps`, Ruff `B` (bugbear) and `S` (bandit security).

## Pitfalls
- Mixing `.eslintrc` and `eslint.config.js`; ESLint 9 uses only flat config by default.
- Type-aware linting on huge monorepos without `projectService` is slow; enable it and cache with `--cache`.
- Disabling rules inline everywhere; fix or turn off the rule project-wide with a reason.
- Windows CRLF line endings fighting Prettier; set `.gitattributes` `* text=auto eol=lf`.

## Done when
- [ ] `lint` and `format:check` pass in CI with zero warnings.
- [ ] Pre-commit hooks format staged files automatically.
- [ ] Editors format on save using the project config.
- [ ] The mass-format commit is in `.git-blame-ignore-revs`.
