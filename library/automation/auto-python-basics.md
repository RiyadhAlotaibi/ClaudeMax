---
id: auto-python-basics
title: Python automation basics
category: automation
tags: [python, pathlib, subprocess, argparse, venv, scripting]
summary: Build cross-platform Python automation with pathlib, subprocess, argparse and a dry-run flag, isolated in a virtual environment.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Python automation basics

**Use when:** the automation must run on Windows, macOS and Linux alike, or needs libraries (Excel, images, HTTP) that shell scripts lack.

## Quick start: setup
```bash
python -m venv .venv                       # (ask first) creates a local environment
# Windows: .venv\Scripts\activate   macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt            # (ask first)
```

## Script template
```python
#!/usr/bin/env python3
"""Move files older than N days from SRC to DST. Dry run by default."""
import argparse, logging, shutil, subprocess, sys, time
from pathlib import Path

def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("src", type=Path)
    ap.add_argument("dst", type=Path)
    ap.add_argument("--days", type=int, default=30)
    ap.add_argument("--apply", action="store_true", help="actually move files")
    a = ap.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    if not a.src.is_dir():
        logging.error("source missing: %s", a.src); return 2
    cutoff = time.time() - a.days * 86400
    moved = 0
    for f in a.src.iterdir():
        if f.is_file() and f.stat().st_mtime < cutoff:
            logging.info("%s %s -> %s", "MOVE" if a.apply else "WOULD MOVE", f.name, a.dst)
            if a.apply:
                a.dst.mkdir(parents=True, exist_ok=True)
                shutil.move(str(f), a.dst / f.name)
            moved += 1
    logging.info("%d files %s", moved, "moved" if a.apply else "would move")
    return 0

if __name__ == "__main__":
    sys.exit(main())
```
Run `python archive.py D:/Downloads D:/Archive` to preview, then add `--apply` (ask first).

## Core moves
- Dry run is the default; a flag like `--apply` performs changes. This makes "(ask first)" natural.
- `subprocess.run(["git", "status", "--short"], check=True, capture_output=True, text=True)`: pass a list, never `shell=True` with user input.
- Paths: `Path.home() / "Documents"`, `p.glob("**/*.csv")`, `p.read_text(encoding="utf-8")`. Always set `encoding="utf-8"` for Arabic text on Windows.
- Exit codes: return 0 on success, non-zero on failure so schedulers notice.
- Standard library first: `csv`, `json`, `zipfile`, `shutil`, `datetime`, `urllib`. Add packages only when they save real work.
- Pin dependencies: `pip freeze > requirements.txt`.
- Long jobs: show progress with `tqdm` and make them resumable by skipping finished outputs.

## Pitfalls
- Installing packages globally with `sudo pip` or into system Python. Use a venv.
- `shutil.rmtree` on a computed path without checks. Assert the path is inside the expected folder first: `assert target.resolve().is_relative_to(base.resolve())`.
- Windows console encoding garbles Arabic output. Set `PYTHONUTF8=1` or run Python 3.15 or newer, where UTF-8 mode is the default.

## Done when
- [ ] The script previews changes by default and applies only with a flag.
- [ ] It runs in a venv with pinned requirements.
- [ ] It logs actions and returns proper exit codes.
