---
id: auto-action-log
title: Logging what automation did
category: automation
tags: [logging, audit-trail, jsonl, transcript, rotation, undo]
summary: Record every automated action as structured JSON lines with time, target, result and undo info, rotate logs, and keep secrets out.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Logging what automation did

**Use when:** any script changes files, settings or apps, so the user can see what happened, prove it, and undo it.

## Quick start: PowerShell JSON lines log
```powershell
$LogDir = Join-Path $env:LOCALAPPDATA 'ClaudeMax\logs'
New-Item $LogDir -ItemType Directory -Force | Out-Null
$LogFile = Join-Path $LogDir ("actions-{0:yyyy-MM}.jsonl" -f (Get-Date))

function Write-ActionLog {
  param([string]$Action, [string]$Target, [string]$Result = 'ok', [string]$Undo = '', [switch]$DryRun)
  [ordered]@{ ts = (Get-Date).ToString('o'); host = $env:COMPUTERNAME; script = $MyInvocation.PSCommandPath
    action = $Action; target = $Target; result = $Result; dryRun = [bool]$DryRun; undo = $Undo } |
    ConvertTo-Json -Compress | Add-Content -Path $LogFile -Encoding UTF8
}

Write-ActionLog -Action 'move' -Target 'D:\Downloads\a.zip -> D:\Downloads\zip\a.zip' `
  -Undo "Move-Item 'D:\Downloads\zip\a.zip' 'D:\Downloads\a.zip'"
```
Read it back: `Get-Content $LogFile | ConvertFrom-Json | Where-Object result -ne 'ok' | Format-Table ts, action, target, result`.

## Python: rotating logger
```python
import json, logging, os
from logging.handlers import RotatingFileHandler
from pathlib import Path
log_dir = Path(os.getenv("LOCALAPPDATA", Path.home() / ".local/state")) / "ClaudeMax" / "logs"
log_dir.mkdir(parents=True, exist_ok=True)
h = RotatingFileHandler(log_dir / "actions.jsonl", maxBytes=5_000_000, backupCount=5, encoding="utf-8")
log = logging.getLogger("claudemax"); log.addHandler(h); log.setLevel(logging.INFO)
def action(**kw): log.info(json.dumps(kw, ensure_ascii=False))
action(action="resize", target="in/photo.jpg", result="ok", undo="original kept in in/")
```

## Core moves
- One line per action, written right after the action completes, including failures with the error message.
- Include an `undo` field whenever a reverse operation exists (old name, original path, previous value of a setting).
- Log dry runs too, flagged `dryRun: true`, so the preview is reviewable later.
- Full console capture for long sessions: `Start-Transcript -Path "$LogDir\session-$(Get-Date -f yyyyMMdd-HHmmss).txt"`.
- Rotation: monthly file names (PowerShell above) or size-based rotation (Python above); delete logs older than 6 months (ask first).
- Summaries for the user: count actions by type and result at the end of a run, and print the log path.

## Pitfalls
- Logging secrets: tokens, passwords, clipboard content, full request headers. Redact before writing (`-replace '(?i)(token|key|password)=\S+', '$1=***'`).
- Writing logs inside the folder being processed triggers watchers and backups. Keep logs in `%LOCALAPPDATA%\ClaudeMax\logs` or `~/.local/state/ClaudeMax/logs`.
- Plain text messages are hard to filter. Keep the structured JSON fields stable.

## Done when
- [ ] Every change made by the automation has a log line with time, target and result.
- [ ] Undo information exists for reversible actions.
- [ ] No secrets appear in the logs.
- [ ] The user knows where the logs live.
