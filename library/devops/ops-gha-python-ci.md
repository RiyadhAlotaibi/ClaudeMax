---
id: ops-gha-python-ci
title: GitHub Actions CI for Python
category: devops
tags: [github-actions, ci, python, pytest, ruff, uv, mypy]
summary: Python CI with uv or pip cache, ruff lint, mypy and pytest with coverage on every pull request.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GitHub Actions CI for Python

**Use when:** a Python package, API or script repo needs automated lint, type and test checks.

## Quick start
```yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
permissions: { contents: read }
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: astral-sh/setup-uv@v5
        with: { enable-cache: true }
      - run: uv python install 3.12
      - run: uv sync --all-extras --dev
      - run: uv run ruff check .
      - run: uv run ruff format --check .
      - run: uv run mypy src
      - run: uv run pytest -q --cov=src --cov-report=xml
```
Plain pip variant:
```yaml
      - uses: actions/setup-python@v5
        with: { python-version: "3.12", cache: pip }
      - run: pip install -r requirements.txt -r requirements-dev.txt
      - run: pytest -q
```

## Core moves
- Prefer `uv`: installs are 10x to 50x faster than pip and `uv.lock` makes them reproducible.
- `ruff` replaces flake8, isort and black in one tool; configure it in `pyproject.toml`.
- Fail the build under a coverage floor: `pytest --cov=src --cov-fail-under=80`.
- Services for integration tests: add a `services: postgres:` block with `image: postgres:16` and a health option.
- Cache key must include the lockfile; setup-python does this automatically from `requirements*.txt`.
- Test the oldest and newest supported Python with a matrix (see ops-gha-matrix-builds).

## Pitfalls
- Missing `__init__.py` or wrong `src` layout makes imports pass locally and fail in CI: run `pip install -e .` or use `uv sync`.
- Floating dependencies break builds overnight; commit a lockfile.
- `pytest` collects nothing because test files do not start with `test_`.
- Windows-only path code: run a `windows-latest` job if users are on Windows.

## Done when
- [ ] Lint, format check, type check and tests run on every pull request.
- [ ] Dependency cache is used on repeat runs.
- [ ] Coverage report is produced and has a minimum threshold.
- [ ] CI time is under 5 minutes for the main job.
