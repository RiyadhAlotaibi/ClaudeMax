---
id: pc-system-file-repair
title: System file repair with SFC and DISM
category: pc-care
tags: [windows, sfc, dism, restorehealth, corruption, cbs-log]
summary: Repair corrupted Windows system files in the right order, DISM RestoreHealth then SFC, and read the CBS log to confirm the result.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# System file repair with SFC and DISM

**Use when:** Windows features crash, updates fail repeatedly, Settings or Start will not open, or after malware removal.

## Quick start (elevated terminal)
```powershell
DISM /Online /Cleanup-Image /CheckHealth      # seconds, read only
DISM /Online /Cleanup-Image /ScanHealth       # 5 to 15 minutes, read only
DISM /Online /Cleanup-Image /RestoreHealth    # (ask first) downloads clean files from Windows Update
sfc /scannow                                  # (ask first) repairs protected system files
```
Order matters: DISM fixes the component store that SFC copies from, so run DISM first, then SFC.

## Read the result
- "Windows Resource Protection did not find any integrity violations": clean.
- "found corrupt files and successfully repaired them": run `sfc /scannow` once more to confirm a clean pass.
- "found corrupt files but was unable to fix some of them": extract details:
```powershell
Select-String -Path "$env:WINDIR\Logs\CBS\CBS.log" -Pattern '\[SR\]' |
  Select-Object -Last 40 | ForEach-Object Line | Set-Content "$env:USERPROFILE\Desktop\sfc-details.txt"
```

## Core moves
- RestoreHealth without internet or with a broken Windows Update: mount a matching Windows ISO (same version and build, check with `winver`) and point DISM at it: `DISM /Online /Cleanup-Image /RestoreHealth /Source:wim:E:\sources\install.wim:1 /LimitAccess` (ask first). Use `install.esd` with `esd:` when the ISO has no WIM. Find the right index with `DISM /Get-WimInfo /WimFile:E:\sources\install.wim`.
- DISM log: `C:\Windows\Logs\DISM\dism.log`. Error `0x800f081f` means the source files were not found: supply a matching ISO.
- Offline repair when Windows will not boot: from WinRE command prompt, `sfc /scannow /offbootdir=C:\ /offwindir=C:\Windows` (ask first). Drive letters can differ in WinRE; check with `bcdedit` or `dir`.
- After repair, reboot and rerun the failing action (update, app) to confirm.
- If both tools pass but problems persist, check disk health (`pc-disk-health`) and RAM (`pc-ram-cpu-diagnosis`). Bad hardware recreates corruption.
- Last resort that keeps files and apps: in-place upgrade by running `setup.exe` from a matching ISO and choosing "Keep personal files and apps" (ask first).

## Pitfalls
- Running SFC in a non-admin shell prints "You must be an administrator". Open Terminal (Admin).
- DISM appears stuck at 62.3 percent for a long time. Normal; wait up to 30 minutes.
- An ISO of a different build makes DISM fail or install mismatched files. Match the build exactly.
- Do not run cleanup tools in parallel with SFC; both lock the component store.

## Done when
- [ ] DISM RestoreHealth reports "The restore operation completed successfully".
- [ ] A final `sfc /scannow` reports no integrity violations.
- [ ] The original symptom was retested after a reboot.
