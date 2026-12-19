---
id: pc-macos-updates
title: macOS updates with softwareupdate and Homebrew
category: pc-care
tags: [macos, softwareupdate, homebrew, brew, mas, updates]
summary: Update macOS, Homebrew formulae and casks, and App Store apps from the terminal, with safe checks before restarts.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# macOS updates with softwareupdate and Homebrew

**Use when:** a Mac needs system patches, `brew` packages are stale, or the user wants one command for a monthly update pass.

## Quick start
```bash
softwareupdate --list                    # what Apple offers
sudo softwareupdate --install --all      # (ask first) installs; some need a restart
sudo softwareupdate -ia --restart        # (ask first) install all and restart when needed

brew update                              # (ask first) refresh Homebrew itself
brew outdated                            # list stale formulae and casks
brew upgrade                             # (ask first) upgrade everything listed
brew cleanup --prune=30                  # (ask first) remove old versions and downloads
brew doctor                              # health check, read only
```

## Core moves
- Check the current version first: `sw_vers`. Major upgrades (for example 15 to 26) show as separate items; only install them on explicit request.
- `softwareupdate --list` marks items with `Action: restart`. Warn the user to save work before those.
- Casks that update themselves (Chrome, Slack) are skipped by `brew upgrade`. Include them with `brew upgrade --cask --greedy` (ask first).
- Pin a formula that must not move: `brew pin node@20` (ask first). Unpin with `brew unpin`.
- App Store apps: `brew install mas` (ask first), then `mas outdated` and `mas upgrade` (ask first). The user must be signed into the App Store themselves.
- Background check without installing: `softwareupdate --list --no-scan` uses the last scan result.
- Logs for failed updates: `log show --predicate 'process == "softwareupdated"' --last 1h | tail -50`.

## Pitfalls
- Running `sudo brew ...` breaks file ownership. Homebrew must run as the normal user.
- Apple Silicon Macs keep Homebrew in `/opt/homebrew`, Intel Macs in `/usr/local`. Wrong PATH means "command not found" after updates; fix with `eval "$(/opt/homebrew/bin/brew shellenv)"`.
- `brew upgrade` on a dev machine can bump Python or Postgres majors. Pin those or use version managers.
- Updating on low battery: macOS refuses or stalls. Plug in first.

## Done when
- [ ] `softwareupdate --list` reports "No new software available" or only items the user skipped.
- [ ] `brew outdated` is empty except pinned items.
- [ ] `brew doctor` reports "Your system is ready to brew" or only known warnings.
- [ ] The user knows if a restart is still pending.
