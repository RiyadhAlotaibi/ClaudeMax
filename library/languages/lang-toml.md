---
id: lang-toml
title: TOML
category: languages
tags: [toml, config, pyproject, cargo, taplo]
summary: Write correct TOML 1.0 config for pyproject, Cargo, Hugo and app settings: tables, arrays of tables, dates, and taplo checks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# TOML

**Use when:** editing `pyproject.toml`, `Cargo.toml`, `netlify.toml`, `wrangler.toml`, Hugo or app configuration in TOML.

## Quick start
```bash
cargo install taplo-cli --locked     # (ask first)  or: npm i -D @taplo/cli
taplo check config.toml
taplo fmt config.toml
python -c "import tomllib,sys; tomllib.load(open(sys.argv[1],'rb'))" pyproject.toml   # 3.11+
```

## Snippet
```toml
# app.toml
title = "RiyadhShop"
debug = false
max_upload_mb = 25
launched = 2026-03-01T09:00:00+03:00    # native offset datetime
ratio = 0.75

[server]
host = "0.0.0.0"
port = 8080
allowed_origins = ["https://example.com", "https://admin.example.com"]

[database]
url = "postgres://app@localhost:5432/shop"
pool = { min = 2, max = 10 }           # inline table, must stay on one line

[theme.colors]                          # same as [theme] with colors = {...}
gold = "#C9A227"
emerald = "#0F9D76"

[[payment_methods]]                     # array of tables: one entry each
name = "mada"
enabled = true

[[payment_methods]]
name = "apple_pay"
enabled = true

[features]
"new-checkout" = true                   # quoted key with a dash is fine bare too
site.name.ar = "متجر الرياض"            # dotted keys create nested tables
```

## Core moves
- Key/value pairs belong to the most recent `[table]` header; put top-level keys before the first header.
- `[a.b]` declares nested tables; `[[items]]` appends one element to an array of tables.
- Strings: basic `"..."` with escapes, literal `'C:\path'` without escapes, multi-line `"""` or `'''`.
- Native types: integers (64-bit), floats, booleans, offset and local datetimes, arrays, inline tables.
- Python reads TOML with the standard `tomllib` (3.11+, read-only); write with `tomli-w` or `tomlkit` (keeps comments).
- In `pyproject.toml`, tool config lives under `[tool.<name>]`, for example `[tool.ruff]` and `[tool.pytest.ini_options]`.

## Pitfalls
- Defining the same table twice, or a key then a table with the same name, is an error.
- Inline tables must fit on one line and cannot be extended later (TOML 1.0).
- Windows paths in basic strings need doubled backslashes; use literal single-quoted strings.
- Keys after an `[[array]]` header go into the last element, not the parent; order matters.
- Rewriting TOML with a plain dict serializer drops comments; use `tomlkit` for edits.

## Done when
- [ ] `taplo check` passes and `taplo fmt --check` is clean.
- [ ] The consuming tool loads it (`pip install -e .`, `cargo metadata`, app start).
- [ ] Paths use literal strings, dates use real TOML datetimes.
- [ ] Comments preserved after automated edits.
