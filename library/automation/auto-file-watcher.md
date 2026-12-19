---
id: auto-file-watcher
title: File watching and automatic actions
category: automation
tags: [filesystemwatcher, watchexec, inotify, fswatch, chokidar, debounce]
summary: React automatically when files are created or changed, with debounced FileSystemWatcher, watchexec, inotifywait or fswatch.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# File watching and automatic actions

**Use when:** new downloads should be sorted, saved images converted, Markdown rebuilt to PDF on save, or a folder synced when something drops in.

## Quick start (PowerShell, no install)
```powershell
$dir = "$env:USERPROFILE\Downloads"
$w = New-Object System.IO.FileSystemWatcher $dir, '*.*'
$w.IncludeSubdirectories = $false
$w.NotifyFilter = [IO.NotifyFilters]'FileName, LastWrite'
$w.EnableRaisingEvents = $true

$action = {
  $path = $Event.SourceEventArgs.FullPath
  Start-Sleep -Seconds 2                                   # let the writer finish
  if ($path -match '\.(crdownload|part|tmp)$') { return }  # skip partial downloads
  $ext = [IO.Path]::GetExtension($path).TrimStart('.').ToLower()
  $target = Join-Path (Split-Path $path) ($ext ? $ext : 'other')
  New-Item $target -ItemType Directory -Force | Out-Null
  Move-Item -LiteralPath $path -Destination $target -ErrorAction SilentlyContinue
  Add-Content "$env:LOCALAPPDATA\ClaudeMax\logs\watch.log" "$(Get-Date -f s) moved $path -> $target"
}
Register-ObjectEvent $w Created -SourceIdentifier DlSorter -Action $action | Out-Null
"Watching $dir. Stop with: Unregister-Event DlSorter"
```
The ternary `? :` needs PowerShell 7; in 5.1 use `if ($ext) { $ext } else { 'other' }`. Moving files is a change: confirm the rule with the user before starting the watcher (ask first).

## Cross-platform tools
```bash
watchexec -e md -- pandoc notes.md -o notes.pdf          # rerun on change (winget/brew/cargo install, ask first)
inotifywait -m -e close_write --format '%w%f' ~/inbox | while read f; do echo "new: $f"; done   # Linux
fswatch -o ~/inbox | xargs -n1 -I{} ./process.sh         # macOS
npx chokidar-cli "src/**/*.css" -c "npm run build:css"   # Node projects
```

## Core moves
- Debounce: editors save several times per keystroke burst. Wait 1 to 2 seconds or use `watchexec --debounce 500ms`.
- Watch for `close_write` (Linux) or check the file can be opened exclusively before processing, so half-written files are not touched.
- Ignore your own outputs, or the watcher loops forever (writing `out/` inside the watched tree).
- Keep the action idempotent and log every action (`auto-action-log`).
- Run permanently with a logon task (`auto-run-at-login`) instead of a terminal left open.

## Pitfalls
- FileSystemWatcher's internal buffer overflows with thousands of events; raise `InternalBufferSize` to 64KB or watch narrower filters.
- Network drives and OneDrive placeholders fire unreliable events. Poll every minute there instead.
- A watcher that deletes files can wipe data instantly on a bad rule. Move to a staging folder, never delete.

## Done when
- [ ] The watcher reacts to a test file within a few seconds.
- [ ] Partial and temporary files are ignored.
- [ ] Every action is logged and the stop command is known.
