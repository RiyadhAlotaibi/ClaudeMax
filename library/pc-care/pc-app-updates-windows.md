---
id: pc-app-updates-windows
title: Updating apps with winget, Chocolatey and Scoop
category: pc-care
tags: [windows, winget, chocolatey, scoop, updates, package-manager]
summary: See which Windows apps are outdated and upgrade them in one pass with winget, Chocolatey or Scoop, with pins for apps that must stay put.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Updating apps with winget, Chocolatey and Scoop

**Use when:** the user asks to update their programs, a security advisory mentions an app they have, or a monthly maintenance pass is due.

## Quick start (winget, built into Windows 11)
```powershell
winget source update
winget upgrade                                   # list what has updates
winget upgrade --id Mozilla.Firefox --silent     # (ask first) one app
winget upgrade --all --silent --accept-package-agreements --accept-source-agreements   # (ask first)
```
`--accept-package-agreements` accepts publisher licenses, so show the list to the user and get a yes before using it.

## Core moves
- Show only upgradable apps in a table: `winget list --upgrade-available`.
- Include apps winget cannot version-detect: `winget upgrade --all --include-unknown` (ask first).
- Hold an app on its version: `winget pin add --id Microsoft.VisualStudioCode` (ask first). List pins with `winget pin list`, release with `winget pin remove`.
- Close the app before upgrading it; running browsers and editors often fail with installer exit code `0x8A15000F` or a reboot request.
- Chocolatey (if installed, elevated shell): `choco outdated` then `choco upgrade all -y` (ask first). Exclude one: `choco upgrade all -y --except="'googlechrome'"`.
- Scoop (per user, no admin): `scoop update` (ask first, updates Scoop and buckets), `scoop status`, `scoop update *` (ask first), `scoop cleanup *` (ask first) to drop old versions.
- Microsoft Store apps: `winget upgrade --source msstore` or Store > Library > Get updates.
- Log the run: `winget upgrade --all --silent --accept-package-agreements --accept-source-agreements --log "$env:TEMP\winget-upgrade.log"` (ask first).

## Pitfalls
- Two managers owning the same app (Chocolatey and winget both upgrading Chrome) cause version fights. Pick one owner per app.
- `--all` also upgrades runtimes such as Python or Node, which can break projects. Pin them on developer machines.
- Some apps self-update (Chrome, Steam). winget may list them as outdated briefly; that is fine.
- Corporate PCs may block winget sources; do not try to bypass policy.

## Done when
- [ ] `winget upgrade` lists nothing except pinned or user-skipped apps.
- [ ] Chocolatey `choco outdated` and Scoop `scoop status` (when used) show no pending updates.
- [ ] The user saw the list before any bulk upgrade and approved it.
- [ ] Failed upgrades are reported with their app id and error code.
