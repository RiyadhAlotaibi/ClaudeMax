---
id: auto-scheduled-tasks
title: Scheduled tasks with schtasks and Register-ScheduledTask
category: automation
tags: [schtasks, scheduled-task, cron, launchd, scheduling, windows]
summary: Run scripts on a schedule with schtasks or Register-ScheduledTask on Windows, cron on Linux and launchd on macOS, with logging and safe settings.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Scheduled tasks with schtasks and Register-ScheduledTask

**Use when:** a script should run daily, weekly or at a fixed time without the user starting it (backups, cleanup, reports).

## Quick start (schtasks)
```powershell
# (ask first) daily at 09:00 as the current user, in a ClaudeMax folder
schtasks /create /tn "ClaudeMax\DailyReport" /sc daily /st 09:00 `
  /tr "powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File C:\Scripts\report.ps1"
schtasks /query /tn "ClaudeMax\DailyReport" /v /fo list
schtasks /run /tn "ClaudeMax\DailyReport"            # test now
schtasks /delete /tn "ClaudeMax\DailyReport" /f      # (ask first) remove
```

## Register-ScheduledTask (more options)
```powershell
# (ask first)
$action   = New-ScheduledTaskAction -Execute 'pwsh.exe' -Argument '-NoProfile -File "C:\Scripts\backup.ps1"'
$trigger  = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Friday -At 21:00
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries `
            -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Hours 2) -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName 'WeeklyBackup' -TaskPath '\ClaudeMax\' -Action $action -Trigger $trigger -Settings $settings
Get-ScheduledTaskInfo -TaskName 'WeeklyBackup' -TaskPath '\ClaudeMax\' | Select-Object LastRunTime, LastTaskResult, NextRunTime
```

## Linux and macOS
```bash
crontab -e                       # (ask first) add: 0 9 * * * /home/me/scripts/report.sh >> /home/me/logs/report.log 2>&1
crontab -l
systemctl --user list-timers     # systemd user timers are the modern alternative
```
macOS: put a plist in `~/Library/LaunchAgents/com.claudemax.report.plist` with `StartCalendarInterval` (Hour 9, Minute 0), then `launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.claudemax.report.plist` (ask first).

## Core moves
- Keep all tasks in a `\ClaudeMax\` folder so they are easy to audit and remove.
- `-StartWhenAvailable` runs a missed task after the PC wakes; essential for laptops.
- Use absolute paths everywhere; the working directory is `C:\Windows\System32` by default.
- Log inside the script (`auto-action-log`); `LastTaskResult` 0 means success, `0x1` means the script failed.
- Run as SYSTEM or with highest privileges only when required: `/ru SYSTEM` or `/rl HIGHEST` (ask first).
- Cron syntax check: minute hour day-of-month month day-of-week; `*/15 * * * *` is every 15 minutes.

## Pitfalls
- Storing a password with `/rp` to run when logged off. Avoid; prefer tasks that run when the user is logged on, or SYSTEM for machine tasks.
- `-WindowStyle Hidden` still flashes a console briefly with `powershell.exe`. Accept it or launch through `conhost --headless` on Windows 11.
- cron has a minimal PATH; call `/usr/bin/python3` instead of `python3`.

## Done when
- [ ] The task exists in the ClaudeMax folder with the agreed schedule.
- [ ] A manual run (`schtasks /run`) succeeded and wrote its log.
- [ ] The removal command was shared with the user.
