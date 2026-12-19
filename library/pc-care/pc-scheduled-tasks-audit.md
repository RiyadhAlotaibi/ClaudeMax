---
id: pc-scheduled-tasks-audit
title: Scheduled tasks audit
category: pc-care
tags: [windows, scheduled-tasks, persistence, malware, audit, powershell]
summary: Find non-Microsoft scheduled tasks, inspect what they run and when, and disable suspicious ones without breaking Windows.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Scheduled tasks audit

**Use when:** hunting persistence after a malware alert, investigating random popups or CPU spikes at fixed times, or cleaning leftovers from uninstalled apps.

## Quick start
```powershell
Get-ScheduledTask |
  Where-Object { $_.TaskPath -notlike '\Microsoft\*' -and $_.State -ne 'Disabled' } |
  ForEach-Object {
    $info = $_ | Get-ScheduledTaskInfo
    [pscustomobject]@{
      Task     = "$($_.TaskPath)$($_.TaskName)"
      RunAs    = $_.Principal.UserId
      Execute  = ($_.Actions | ForEach-Object { "$($_.Execute) $($_.Arguments)" }) -join ' | '
      Triggers = ($_.Triggers | ForEach-Object { $_.CimClass.CimClassName -replace 'MSFT_Task','' }) -join ','
      LastRun  = $info.LastRunTime
      Result   = '0x{0:X}' -f $info.LastTaskResult
    }
  } | Format-Table -Wrap
```

## Core moves
- Red flags: actions that run `powershell -enc`, `mshta`, `rundll32` with a URL, `wscript` on a `.js` or `.vbs`, or any binary in `%APPDATA%`, `%TEMP%` or `C:\Users\Public`.
- Decode an encoded command to read it (never run it): `[Text.Encoding]::Unicode.GetString([Convert]::FromBase64String('<b64>'))`.
- Tasks running as `SYSTEM` from a user-writable folder are high risk; report them first.
- Full XML for one task: `Export-ScheduledTask -TaskName 'Name' -TaskPath '\'`. Save it before any change so it can be re-imported.
- Disable, do not delete: `Disable-ScheduledTask -TaskName 'Name' -TaskPath '\Vendor\'` (ask first). Undo with `Enable-ScheduledTask`.
- Delete only leftovers of uninstalled apps whose executable no longer exists: `Test-Path` the path first, then `Unregister-ScheduledTask -TaskName 'Name' -Confirm:$false` (ask first).
- Legacy view and CSV for a report: `schtasks /query /fo csv /v > "$env:USERPROFILE\Desktop\tasks.csv"`.
- LastTaskResult `0x0` is success, `0x41301` is running, `0x80070002` means the file is missing (orphaned task).

## Pitfalls
- Disabling tasks under `\Microsoft\Windows\` breaks updates, Defender and maintenance. Leave them unless a vendor document says otherwise.
- Updaters (Google, Edge, Adobe) look noisy but keep apps patched. Keep them enabled.
- Malware names tasks like real ones (`GoogleUpdateTaskMachineUA` with a path in `%APPDATA%`). Always check the path, not the name.

## Done when
- [ ] Every non-Microsoft enabled task is listed with its action, account and trigger.
- [ ] Suspicious tasks were exported to XML and disabled only with user approval.
- [ ] Orphaned tasks pointing to missing files were removed or flagged.
- [ ] Findings are summarized in a short table for the user.
