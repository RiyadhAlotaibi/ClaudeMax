---
id: qa-debug-python
title: Python Debugging
category: quality
tags: [python, pdb, debugpy, tracebacks]
summary: Debug Python with breakpoint(), pdb commands, post-mortem, debugpy for VS Code and remote containers, and better tracebacks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Python Debugging

**Use when:** A Python script, Django or FastAPI app, or pytest test misbehaves and you need to inspect state step by step.

## Quick start
```python
def apply_coupon(cart, coupon):
    breakpoint()            # drops into pdb; disable globally with PYTHONBREAKPOINT=0
    ...
```
```bash
python -m pdb -c continue script.py      # post-mortem on crash
pytest -x --pdb                          # debugger on first failure
pytest --trace tests/test_cart.py::test_coupon   # break at test start
python -X dev -X tracemalloc=5 app.py    # dev mode warnings and allocation tracebacks
```

## Core moves
- pdb essentials: `n` next, `s` step into, `c` continue, `r` return, `l` list, `ll` whole function, `p expr`, `pp obj`, `w` where, `u`/`d` up/down frames, `b file:line, cond`.
- `interact` in pdb opens a full REPL in the current frame.
- Post-mortem in code: `import pdb, sys; pdb.post_mortem(sys.exc_info()[2])` inside an except block.
- VS Code: Python extension 'Debug Test' on any pytest test; for Django use `"django": true` and `--noreload`.
- Remote or Docker: `python -m debugpy --listen 127.0.0.1:5678 --wait-for-client app.py` and attach from VS Code with port forwarding.
- Readable tracebacks: Python 3.11+ shows the exact expression; `rich.traceback.install(show_locals=True)` adds locals in dev.
- Logging over prints: `logging.basicConfig(level=logging.DEBUG, format='%(asctime)s %(name)s %(message)s')`.
- Async code: `asyncio.run(main(), debug=True)` reports never-awaited coroutines and slow callbacks.

## Pitfalls
- Leaving `breakpoint()` in code hangs servers and CI; add Ruff rule `T100` to catch it.
- Debugging with auto-reload servers spawns two processes; disable reload while debugging.
- debugpy listening on 0.0.0.0 in a reachable container; bind to localhost and tunnel.
- `show_locals=True` in production logs leaks secrets and PII.

## Done when
- [ ] Root cause confirmed in the debugger with the actual values.
- [ ] A pytest test reproduces and now guards the bug.
- [ ] No `breakpoint()` or `pdb` imports remain (Ruff T100 passes).
- [ ] Debug configs for app and tests are committed.
