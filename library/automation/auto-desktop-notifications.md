---
id: auto-desktop-notifications
title: Desktop notifications from scripts
category: automation
tags: [notifications, toast, burnttoast, notify-send, osascript, alerts]
summary: Show native desktop notifications when long jobs finish or fail, on Windows, macOS and Linux, from PowerShell, Bash, Python or Node.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Desktop notifications from scripts

**Use when:** a build, backup, download or scheduled task should tell the user it finished or failed.

## Quick start: Windows
```powershell
# No install: balloon tip through Windows Forms
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
$n = New-Object System.Windows.Forms.NotifyIcon
$n.Icon = [System.Drawing.SystemIcons]::Information
$n.Visible = $true
$n.ShowBalloonTip(5000, 'ClaudeMax', 'Backup finished: 1,204 files', [System.Windows.Forms.ToolTipIcon]::Info)
Start-Sleep 6; $n.Dispose()

# Richer toasts with the BurntToast module
Install-Module BurntToast -Scope CurrentUser        # (ask first)
New-BurntToastNotification -Text 'Build passed', 'site deployed to preview' -AppLogo "C:\Scripts\logo.png"
```

## macOS and Linux
```bash
osascript -e 'display notification "Backup finished" with title "ClaudeMax" sound name "Glass"'
notify-send "ClaudeMax" "Backup finished" --icon=dialog-information --urgency=normal
notify-send -u critical "ClaudeMax" "Backup FAILED, see ~/logs/backup.log"
```

## From code
```python
# pip install plyer   (ask first)
from plyer import notification
notification.notify(title="ClaudeMax", message="Export done", timeout=5)
```
```js
// npm i node-notifier   (ask first)
import notifier from 'node-notifier';
notifier.notify({ title: 'ClaudeMax', message: 'Tests passed', sound: true });
```

## Core moves
- Notify on both outcomes, and make failure louder (critical urgency, sound).
- Wrap long commands: `npm run build; if ($?) { notify 'ok' } else { notify 'failed' }` in PowerShell, `cmd && ok || fail` in Bash.
- Keep messages short: title plus one line with a number ("1,204 files", "3 tests failed").
- Scheduled tasks running as SYSTEM cannot show notifications on the user's desktop; run them as the logged-on user.
- Do Not Disturb and Focus modes hide notifications; also write the result to a log (`auto-action-log`).

## Pitfalls
- Putting secrets, tokens or private message content in notifications: they show on the lock screen.
- Spamming a notification per file. Batch into one summary.
- Forgetting `Dispose()` on NotifyIcon leaves a ghost tray icon until hovered.

## Done when
- [ ] Success and failure notifications both appear on the user's desktop.
- [ ] Messages are short and contain no sensitive data.
- [ ] The same result is also in a log file.
