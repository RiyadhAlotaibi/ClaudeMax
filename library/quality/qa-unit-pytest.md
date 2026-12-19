---
id: qa-unit-pytest
title: Unit Testing with pytest
category: quality
tags: [python, pytest, fixtures, parametrize]
summary: Test Python code with pytest fixtures, parametrize, monkeypatch, tmp_path and coverage, with a clean pyproject config.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Unit Testing with pytest

**Use when:** Writing or organizing tests for Python libraries, scripts, Django or FastAPI apps.

## Quick start
```toml
# pyproject.toml
[tool.pytest.ini_options]
testpaths = ["tests"]
addopts = "-ra -q --strict-markers"
```
```python
# tests/test_price.py
import pytest
from shop.price import total_with_vat

@pytest.mark.parametrize("net,gross", [(100, 115), (9.99, 11.49), (0, 0)])
def test_total_with_vat(net, gross):
    assert total_with_vat(net) == pytest.approx(gross)

def test_negative_rejected():
    with pytest.raises(ValueError, match="negative"):
        total_with_vat(-1)
```
```bash
pip install pytest pytest-cov    # (ask first)
pytest --cov=shop --cov-report=term-missing
```

## Core moves
- Fixtures in `conftest.py` for shared setup; scope `function` by default, `session` only for expensive immutable things.
- `tmp_path` for files, `monkeypatch.setenv` / `monkeypatch.setattr` for env and functions, `capsys` for stdout.
- `pytest.approx` for floats, or use `Decimal` for money in the code itself.
- Run focused: `pytest -k vat`, `pytest tests/test_price.py::test_negative_rejected`, `pytest -x --lf` (stop on first, rerun last failed).
- Mark slow and integration tests (`@pytest.mark.integration`) and register markers so typos fail.
- Parallelize with pytest-xdist: `pytest -n auto`.
- Use `freezegun` or `time-machine` to pin `datetime.now()`.
- FastAPI: `TestClient(app)` with dependency overrides; Django: `pytest-django` with `@pytest.mark.django_db`.

## Pitfalls
- Fixtures with hidden side effects across tests; keep them pure or function-scoped.
- Patching the wrong path: patch where the name is looked up (`shop.orders.send_mail`), not where it is defined.
- Comparing floats with `==` for money.
- Tests that pass alone but fail under `-n auto` reveal shared state; fix, do not serialize.

## Done when
- [ ] `pytest` passes with no warnings promoted to errors.
- [ ] Coverage report shows the business logic paths tested.
- [ ] Slow tests are marked and excluded from the fast loop.
- [ ] Suite passes with `-n auto` and random order (`pytest-randomly`).
