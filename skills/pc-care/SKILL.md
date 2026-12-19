---
name: pc-care
description: PC care for Windows - antivirus scan (Microsoft Defender or the installed antivirus), Windows Update, app updates with winget, storage cleanup, scanning suspicious files (hash, signature, Defender, VirusTotal) and a full health check with a clean report. Use when the user says scan, virus, فحص, تحديث, update, clean, تنظيف, storage full, slow PC, or asks if a file is safe.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PC care

Scripts live in `skills/pc-care/scripts/` under the plugin root (two folders above this skill's base directory). Run them with:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "<plugin-root>/skills/pc-care/scripts/<script>.ps1" [args]
```

Every script only reports by default. Add `-Json` to get data for `claudemax:reports`.

| Script | Read only | Changes the system (ask first) |
| --- | --- | --- |
| `pc-health.ps1` | Full health check: disks, memory, antivirus, firewall, pending restart, startup apps, score out of 100 | none |
| `av-scan.ps1` | Antivirus status and threat history | `-Scan Quick`, `-Scan Full`, `-Scan Custom -Path <folder>` (updates signatures first) |
| `win-update.ps1` | Lists pending Windows updates | `-Install` (needs an administrator PowerShell) |
| `app-update.ps1` | Lists apps with updates | `-Id <WingetId>` or `-All` |
| `storage-clean.ps1` | Measures temp, recycle bin, browser caches, thumbnails, update downloads, crash dumps, dev caches | `-Apply -Targets UserTemp,RecycleBin,...` |
| `scan-files.ps1` | SHA-256, signature, Defender scan, VirusTotal hash lookup | `-Upload` sends unknown files to VirusTotal |

## Flow

1. Start with `pc-health.ps1` unless the request is narrow. Show the score and issues in a short table or a `claudemax:reports` page.
2. Propose fixes in plain words with the size or count, for example "أقدر أنظف 5.1 GB: ملفات مؤقتة 1.5 GB، كاش أدوات البرمجة 3.5 GB". Wait for a yes.
3. Run the apply command for only what was approved. Show before and after.
4. Recommend a restart when updates or cleanup need one; never restart on your own.

## Antivirus notes

- If another antivirus (for example Kaspersky, ESET, Bitdefender) is active, Defender runs in passive mode. Say which product protects the PC and scan with Defender only when it is active. `scan-files.ps1 -NoDefender` still checks hashes and signatures.
- If the state is unclear, ask the user to open their antivirus and confirm protection is on.
- Never disable an antivirus or firewall, even if asked; explain the risk and let the user do it.

## Scanning files on scanning sites

- First a hash lookup: it uploads nothing, only the fingerprint. With `VT_API_KEY` set the script reads the result; without it, it prints the VirusTotal link to open in the browser.
- Uploading the file itself shares it with security vendors and it may become downloadable by researchers. Ask before `-Upload` and never upload private documents, keys or personal files.
- A clean result is not a guarantee. Unsigned executables from unknown sites stay risky; say so.

## Cleanup safety

- Never touch Documents, Desktop, Downloads, Pictures or project folders in cleanup.
- Closing browsers before clearing their cache frees more; mention it, do not force-close.
- Files in use are skipped automatically, that is normal.
