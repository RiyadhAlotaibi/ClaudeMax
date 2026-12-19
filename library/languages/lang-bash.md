---
id: lang-bash
title: Bash
category: languages
tags: [bash, shell, scripting, linux, shellcheck, automation]
summary: Write safe, portable Bash scripts with strict mode, proper quoting, traps, getopts, ShellCheck and bats tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Bash

**Use when:** automating tasks on Linux, macOS, WSL or Git Bash, writing CI steps, installers or glue scripts.

## Quick start
```bash
# (ask first) tools: sudo apt install shellcheck bats   /   brew install shellcheck bats-core
chmod +x deploy.sh
shellcheck deploy.sh
bash -n deploy.sh           # syntax check only
bats test/
```

## Snippet
```bash
#!/usr/bin/env bash
set -Eeuo pipefail
IFS=$'\n\t'

usage() { echo "usage: $0 [-n] -d <dir>" >&2; exit 2; }

dry_run=false dir=""
while getopts ":nd:" opt; do
  case $opt in
    n) dry_run=true ;;
    d) dir=$OPTARG ;;
    *) usage ;;
  esac
done
[[ -n $dir && -d $dir ]] || usage

tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT

backup() {
  local src=$1 name
  name=$(basename -- "$src")
  if $dry_run; then echo "would archive $src"; return; fi
  tar -czf "$tmp/$name.tgz" -C "$(dirname -- "$src")" "$name"
}

while IFS= read -r -d '' f; do
  backup "$f"
done < <(find "$dir" -maxdepth 1 -type d -name '*-site' -print0)
ls -lh "$tmp"
```

## Core moves
- Start with `set -Eeuo pipefail` and quote every expansion: `"$var"`, `"${arr[@]}"`.
- Use `[[ ... ]]` for tests and `(( ... ))` for arithmetic.
- `local` for function variables; return data by `echo` and capture with `$(...)`.
- Handle any file name with `find ... -print0` and `read -r -d ''`.
- Clean up with `trap '...' EXIT`; create temp files with `mktemp`.
- Parse flags with `getopts`; print errors to stderr (`>&2`) and exit non-zero.
- Default values: `${PORT:-8080}`; required values: `${TOKEN:?TOKEN is required}`.

## Pitfalls
- Unquoted `$var` splits on spaces and expands globs; ShellCheck SC2086 flags it.
- Parsing `ls` output breaks on odd names; use globs or `find`.
- `cd dir` failing silently then running `rm`; with `set -e` it stops, or write `cd dir || exit`.
- CRLF line endings from Windows give `$'\r': command not found`; save as LF (`dos2unix`).
- `set -e` is ignored inside `if`, `&&` and `||` conditions; check critical commands explicitly.
- Destructive commands (`rm -rf`, `apt`, `systemctl`) run only after the user confirms (ask first).

## Done when
- [ ] `shellcheck` reports nothing on the script.
- [ ] Runs with a path containing spaces and with no arguments (shows usage).
- [ ] Temp files are removed on success and on failure.
- [ ] Exit code is 0 on success and non-zero on every failure.
