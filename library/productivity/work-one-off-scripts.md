---
id: work-one-off-scripts
title: Quick scripts for one-off jobs
category: productivity
tags: [scripting, one-liners, dry-run, bash, powershell, python]
summary: Write throwaway scripts fast but safely, picking the right tool, previewing on a sample, and keeping the script next to its output.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Quick scripts for one-off jobs

**Use when:** a task will run once or twice (rename 300 files, merge 12 CSVs, extract emails from a folder of exports) and does not deserve a project.

## Quick start: pick the tool in 10 seconds
- Files, Windows settings, Office COM: PowerShell.
- Text streams, Unix servers, pipes: Bash with `rg`, `awk`, `sed`, `jq`.
- Anything with logic, data frames, Excel, HTTP, images: Python.
- JSON-heavy web data: Node or `jq`.

## Recipe: merge many CSVs
```bash
python - <<'PY'
import pandas as pd, glob
files = sorted(glob.glob("exports/*.csv"))
df = pd.concat((pd.read_csv(f, dtype=str).assign(source=f) for f in files), ignore_index=True)
df.to_csv("merged.csv", index=False, encoding="utf-8-sig"); print(len(files), "files", len(df), "rows")
PY
```

## Recipe: extract unique emails from text files (PowerShell)
```powershell
Get-ChildItem .\exports -Recurse -Include *.txt,*.csv |
  Select-String -Pattern '[\w.+-]+@[\w-]+\.[\w.]+' -AllMatches |
  ForEach-Object { $_.Matches.Value.ToLower() } | Sort-Object -Unique | Set-Content emails.txt
(Get-Content emails.txt).Count
```

## Recipe: run something per line with a preview
```bash
while IFS= read -r url; do echo "would fetch: $url"; done < urls.txt          # preview
while IFS= read -r url; do curl -sSfO "$url"; sleep 1; done < urls.txt         # (ask first)
```

## Core moves
- Preview first: print what would happen (`echo`, `-WhatIf`, `--dry-run`), then run for real after a yes.
- Try on a sample: `head -n 20`, `Select-Object -First 5`, or one subfolder before the whole set.
- Write outputs to new files; never edit inputs in place in a one-off.
- Save the script in a `scripts/oneoff/` folder with a date and one-line comment of purpose; future-you will need it again.
- Print a final count (files touched, rows written) so success is visible.
- If it grows past about 50 lines or will run on a schedule, promote it to a proper script (`auto-powershell-basics`, `auto-python-basics`).

## Pitfalls
- One-liners with `rm`, `Remove-Item` or `>` redirection over inputs. Write to new files and delete later with approval.
- Unquoted variables in Bash break on spaces: always `"$f"`.
- Forgetting encoding on Windows (`-Encoding utf8`, `encoding="utf-8"`), which garbles Arabic.

## Done when
- [ ] A preview or sample run matched expectations.
- [ ] The full run printed a count and wrote to new files.
- [ ] The script is saved next to the work with a short note.
