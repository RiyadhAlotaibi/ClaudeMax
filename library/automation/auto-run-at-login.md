---
id: auto-run-at-login
title: Running scripts at login
category: automation
tags: [startup, login, logon-trigger, launchagents, autostart, systemd-user]
summary: Start scripts and tools automatically at sign-in with the Startup folder, a logon scheduled task, LaunchAgents or XDG autostart, with delays.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Running scripts at login

**Use when:** a watcher, hotkey script, sync helper or "start my day" layout should launch every time the user signs in.

## Quick start: Windows Startup folder shortcut (simplest)
```powershell
# (ask first)
$lnk = Join-Path ([Environment]::GetFolderPath('Startup')) 'ClaudeMax Hotkeys.lnk'
$s = (New-Object -ComObject WScript.Shell).CreateShortcut($lnk)
$s.TargetPath = "$env:USERPROFILE\Scripts\claudemax.ahk"
$s.WorkingDirectory = "$env:USERPROFILE\Scripts"
$s.Save()
```
Open the folder for the user: `Start-Process shell:startup`.

## Windows: logon task with a delay
```powershell
# (ask first)
$a = New-ScheduledTaskAction -Execute 'pwsh.exe' -Argument '-NoProfile -WindowStyle Hidden -File "C:\Scripts\watch-downloads.ps1"'
$t = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
$t.Delay = 'PT45S'                                  # 45 seconds after sign-in
$s = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit 0
Register-ScheduledTask -TaskName 'WatchDownloads' -TaskPath '\ClaudeMax\' -Action $a -Trigger $t -Settings $s
```
`-ExecutionTimeLimit 0` lets long-running watchers stay up.

## macOS: LaunchAgent
```xml
<!-- ~/Library/LaunchAgents/com.claudemax.watch.plist -->
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>com.claudemax.watch</string>
  <key>ProgramArguments</key><array><string>/Users/me/scripts/watch.sh</string></array>
  <key>RunAtLoad</key><true/>
  <key>StandardErrorPath</key><string>/tmp/claudemax-watch.err</string>
</dict></plist>
```
Load: `launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.claudemax.watch.plist` (ask first).

## Linux
- Desktop autostart: `~/.config/autostart/claudemax.desktop` with `[Desktop Entry]`, `Type=Application`, `Exec=/home/me/scripts/watch.sh`, `X-GNOME-Autostart-Delay=30` (ask first).
- Background services: a user unit in `~/.config/systemd/user/watch.service`, then `systemctl --user enable --now watch.service` (ask first).

## Core moves
- Delay non-urgent items 30 to 60 seconds so sign-in stays fast (`pc-slow-boot`).
- Prefer the Startup folder for visible apps, a logon task for hidden scripts that need settings like delay or restart on failure.
- Name everything with a ClaudeMax prefix so it is easy to find and remove later.
- Remove: delete the shortcut, `Unregister-ScheduledTask -TaskName WatchDownloads -TaskPath '\ClaudeMax\'`, `launchctl bootout`, or `systemctl --user disable` (ask first).

## Pitfalls
- Registry Run keys work too but are harder for users to see; prefer the options above.
- Scripts that need network at login fail if Wi-Fi is not up yet. Retry with a short loop or add a delay.
- Elevated tasks at logon trigger security prompts or need highest privileges; avoid unless truly required.

## Done when
- [ ] The item starts after a sign-out and sign-in test.
- [ ] Sign-in time did not noticeably increase.
- [ ] The user knows how to turn it off.
