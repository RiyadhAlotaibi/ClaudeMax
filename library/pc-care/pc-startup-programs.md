---
id: pc-startup-programs
title: Audit unwanted startup programs
category: pc-care
tags: [windows, startup, autoruns, performance, persistence, registry]
summary: List every program that starts with Windows from Run keys, startup folders and services, flag unknown ones and disable safely.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Audit unwanted startup programs

**Use when:** boot is slow, unknown windows pop up at login, or a malware check needs the persistence points reviewed.

## Quick start
```powershell
# Everything WMI knows about (Run keys and startup folders)
Get-CimInstance Win32_StartupCommand |
  Select-Object Name, Command, Location, User | Sort-Object Location | Format-Table -AutoSize

# Raw Run keys, including RunOnce
$keys = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run',
        'HKLM:\Software\Microsoft\Windows\CurrentVersion\Run',
        'HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Run',
        'HKCU:\Software\Microsoft\Windows\CurrentVersion\RunOnce'
foreach ($k in $keys) { if (Test-Path $k) { Get-ItemProperty $k | Select-Object * -ExcludeProperty PS* | Format-List; "== $k" } }

# Startup folders
Get-ChildItem "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Startup",
              "$env:ProgramData\Microsoft\Windows\Start Menu\Programs\StartUp" -ErrorAction SilentlyContinue
```

## Core moves
- For each entry, resolve the file and check its signer: `Get-AuthenticodeSignature "C:\path\app.exe" | Select-Object Status, SignerCertificate`. `Valid` from a known vendor is usually fine; `NotSigned` from `%APPDATA%` or `%TEMP%` is suspicious.
- Deep audit with Sysinternals Autoruns (install with `winget install Microsoft.Sysinternals.Autoruns` (ask first)): `autorunsc64 -accepteula -a * -c -h -s -m > autoruns.csv`. `-m` hides Microsoft entries, `-h` adds hashes, `-s` verifies signatures. Note `-accepteula` accepts Sysinternals license terms, so confirm with the user.
- Prefer disabling over deleting: Task Manager > Startup apps > Disable, or Settings > Apps > Startup. These use the reversible `StartupApproved` keys.
- Disable from PowerShell by removing a Run value only after exporting it: `reg export "HKCU\Software\Microsoft\Windows\CurrentVersion\Run" "$env:USERPROFILE\Desktop\run-backup.reg"` then `Remove-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' -Name 'AppName'` (ask first).
- Also check auto-start services that are not Microsoft: `Get-CimInstance Win32_Service | Where-Object { $_.StartMode -eq 'Auto' -and $_.PathName -notmatch 'Windows\\system32' } | Select-Object Name, DisplayName, PathName`.
- Keep: security software, audio and touchpad drivers, cloud sync the user relies on (OneDrive), GPU control panels.
- Startup impact rating "High" in Task Manager means more than 1 second of CPU or 3 MB of disk at boot.

## Pitfalls
- Disabling driver helpers (Realtek, Synaptics, Intel) breaks hotkeys or audio. Look the name up before disabling.
- Malware often reappears because a scheduled task recreates the Run key. Audit tasks too (`pc-scheduled-tasks-audit`).
- Paths with spaces and no quotes in a Run value (`C:\Program Files\x\app.exe`) are an unquoted-path weakness; report it.

## Done when
- [ ] A table of all startup entries with signer status was shown to the user.
- [ ] Unknown or unsigned entries were investigated (hash lookup, file location).
- [ ] Only items the user approved were disabled, with a `.reg` backup saved.
- [ ] Next boot time was compared with the previous one (`pc-slow-boot`).
