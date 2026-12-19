---
id: auto-new-pc-setup
title: Environment setup script for a new PC
category: automation
tags: [winget, winget-configure, brewfile, dotfiles, setup, onboarding]
summary: Rebuild a full working setup on a new PC from exported app lists, winget import or configure, Brewfile, editor extensions and dotfiles.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Environment setup script for a new PC

**Use when:** moving to a new laptop, reinstalling Windows, or onboarding a second person with the same tools.

## Quick start: capture on the old PC
```powershell
winget export -o "$env:USERPROFILE\setup\apps.json" --include-versions
code --list-extensions > "$env:USERPROFILE\setup\vscode-extensions.txt"
git config --global --list > "$env:USERPROFILE\setup\gitconfig.txt"   # review: no tokens inside
Copy-Item $PROFILE "$env:USERPROFILE\setup\Microsoft.PowerShell_profile.ps1" -ErrorAction SilentlyContinue
```
macOS: `brew bundle dump --file=~/setup/Brewfile`.

## On the new PC: restore
```powershell
# (ask first) installs every app in the list; the flags accept publisher and source agreements
winget import -i "$env:USERPROFILE\setup\apps.json" --accept-package-agreements --accept-source-agreements --ignore-unavailable
# (ask first) editor extensions
Get-Content "$env:USERPROFILE\setup\vscode-extensions.txt" | ForEach-Object { code --install-extension $_ }
```
macOS: `brew bundle --file=~/setup/Brewfile` (ask first).

## Declarative option: WinGet Configuration
```yaml
# setup.dsc.yaml   run: winget configure -f setup.dsc.yaml   (ask first)
properties:
  configurationVersion: 0.2.0
  resources:
    - resource: Microsoft.WinGet.DSC/WinGetPackage
      id: git
      directives: { description: Install Git }
      settings: { id: Git.Git, source: winget }
    - resource: Microsoft.WinGet.DSC/WinGetPackage
      id: node
      directives: { description: Install Node LTS }
      settings: { id: OpenJS.NodeJS.LTS, source: winget }
    - resource: Microsoft.WinGet.DSC/WinGetPackage
      id: vscode
      directives: { description: Install VS Code }
      settings: { id: Microsoft.VisualStudioCode, source: winget }
```
Validate first with `winget configure validate -f setup.dsc.yaml`.

## Core moves
- Review `apps.json` before import: remove OEM tools, trials and old runtimes you do not want.
- Order: package managers and Git first, then runtimes (Node, Python), then editors and apps, then dotfiles and fonts.
- Dotfiles in a private Git repository (`.gitconfig`, PowerShell profile, Windows Terminal `settings.json`); never commit tokens, SSH private keys or `.env` files.
- SSH keys and sign-ins are recreated by the user on the new PC (`ssh-keygen -t ed25519`), not copied through chat or scripts.
- Fonts: copy `.ttf` files and install per user by right-click > Install, or through the ClaudeMax font pack instructions.
- Keep the setup folder in cloud storage so it is ready before the next reinstall.

## Pitfalls
- `--include-versions` pins old versions; drop it to get the latest on the new PC.
- Store-only apps need the user signed in to the Microsoft Store.
- Running the import unattended on a work PC can conflict with company software policy. Ask IT.

## Done when
- [ ] `apps.json` (or Brewfile) and extension lists were captured and reviewed.
- [ ] The import finished with a list of any apps that failed.
- [ ] Git, editor, terminal profile and fonts work on the new PC.
- [ ] No secrets were included in exported files.
