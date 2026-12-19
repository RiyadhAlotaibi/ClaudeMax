---
id: lang-python
title: Python
category: languages
tags: [python, scripting, uv, pytest, ruff, typing, automation]
summary: Write clean, typed Python scripts, tools and services with uv, ruff, pytest and modern standard library idioms.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Python

**Use when:** the task is a script, CLI, data job, automation or web backend in Python 3.11 or newer, or an existing Python project needs a fix or a feature.

## Quick start
```bash
# (ask first) install uv: winget install astral-sh.uv   or   curl -LsSf https://astral.sh/uv/install.sh | sh
uv init app && cd app
uv add httpx                 # (ask first) adds a runtime dependency
uv add --dev pytest ruff     # (ask first) dev tools
uv run python main.py
uv run pytest -q
uv run ruff check --fix . && uv run ruff format .
```

## Snippet
```python
from dataclasses import dataclass
from pathlib import Path
import json

@dataclass(frozen=True)
class Item:
    name: str
    price: float

def load(path: Path) -> list[Item]:
    rows = json.loads(path.read_text(encoding="utf-8"))
    return [Item(**row) for row in rows]

def total(items: list[Item]) -> float:
    return round(sum(i.price for i in items), 2)

if __name__ == "__main__":
    print(total(load(Path("items.json"))))
```

## Core moves
- One project, one virtual env: `uv venv` or `python -m venv .venv`, never install into the system interpreter.
- Keep all config in `pyproject.toml` (deps, ruff, pytest, mypy sections).
- Type-hint public functions and check with `uv run mypy --strict src` or `pyright`.
- Use `pathlib.Path` for files and pass `encoding="utf-8"` on every text read and write.
- Use `dataclasses` for plain records and `pydantic` when input comes from users or the network.
- Async I/O: `asyncio.run(main())` plus `asyncio.TaskGroup` (3.11+) for structured concurrency.
- Use `logging` with `logging.basicConfig(level=logging.INFO)` instead of print in tools.
- Tests: `pytest` with plain `assert`, fixtures for setup, `tmp_path` for files, `-x` to stop on first failure.

## Pitfalls
- Mutable default arguments (`def f(x=[])`) are shared between calls; use `x: list | None = None`.
- Windows defaults to a legacy code page; Arabic text breaks without `encoding="utf-8"` or `PYTHONUTF8=1`.
- Closures in loops bind late; `lambda i=i: i` captures the current value.
- A bare `except:` also swallows `KeyboardInterrupt`; catch specific exceptions.
- `is` compares identity, not value; use `==` except for `None`.
- Unpinned deps drift; commit `uv.lock` (or a pinned `requirements.txt`).

## Done when
- [ ] `uv run ruff check .` and `uv run ruff format --check .` pass.
- [ ] `uv run pytest -q` is green and covers the new behaviour.
- [ ] Type checker reports zero errors on changed files.
- [ ] Lock file is committed and the script runs from a fresh clone.
