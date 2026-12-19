---
id: work-large-logs
title: Working with large log files
category: productivity
tags: [logs, ripgrep, jq, tail, powershell, troubleshooting]
summary: Search, slice, follow and summarize multi-gigabyte logs without opening them in an editor, using ripgrep, jq, tail and PowerShell streams.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Working with large log files

**Use when:** a log is too big to open (hundreds of MB or more), or an incident needs the few relevant lines out of millions.

## Quick start
```bash
ls -lh app.log; wc -l app.log                       # size and line count
head -n 5 app.log; tail -n 50 app.log               # format and latest lines
rg -n "ERROR|FATAL" app.log | tail -50              # last errors with line numbers
rg -c "ERROR" app.log                               # how many
rg -n -C 5 "order_id=98431" app.log                 # context around one request
tail -F app.log | rg --line-buffered "ERROR"        # follow live
```
```powershell
Get-Content app.log -Tail 50
Get-Content app.log -Tail 0 -Wait | Select-String 'ERROR'            # follow live
Select-String -Path app.log -Pattern 'ERROR|FATAL' | Select-Object -Last 50 LineNumber, Line
```

## Summaries
```bash
# Top error messages, numbers stripped so similar errors group together
rg "ERROR" app.log | sed -E 's/[0-9]+/N/g' | sort | uniq -c | sort -rn | head -20
# Errors per minute (ISO timestamps at line start)
rg "ERROR" app.log | cut -c1-16 | uniq -c | tail -30
# Time window slice
awk '$0 >= "2026-12-18T14:00" && $0 < "2026-12-18T14:30"' app.log > window.log
# JSON lines logs
jq -c 'select(.level=="error") | {ts, msg, route}' app.jsonl | tail -20
jq -r 'select(.status>=500) | .route' app.jsonl | sort | uniq -c | sort -rn | head
```

## Core moves
- Narrow first by time window, then by severity, then by request or user id. Each step should cut the size by 10x or more.
- Compressed logs: `rg -z "ERROR" app.log.gz` and `zcat app.log.gz | tail` avoid unpacking.
- Windows event logs: `Get-WinEvent -FilterHashtable @{LogName='Application'; Level=2; StartTime=(Get-Date).AddHours(-6)}`.
- systemd: `journalctl -u nginx --since "1 hour ago" -p err`. Docker: `docker logs --since 30m --tail 200 app`.
- Huge single-line files (minified JSON): `head -c 2000 file` instead of `head -n`.
- Share findings as: time range, count, top 3 messages, one example with context, and the first occurrence.

## Pitfalls
- Opening a 2 GB log in an editor freezes it. Stream with the tools above.
- `Get-Content` without `-Tail` or `-ReadCount` reads the whole file into memory; use `Select-String` or `rg` for search.
- Logs contain personal data, tokens and IPs. Redact before pasting excerpts anywhere: `sed -E 's/(token|password)=[^& ]+/\1=***/g'`.

## Done when
- [ ] The relevant window and error lines are extracted into a small file.
- [ ] Top error types are counted.
- [ ] The first occurrence and a context sample are identified.
- [ ] Any shared excerpt is redacted.
