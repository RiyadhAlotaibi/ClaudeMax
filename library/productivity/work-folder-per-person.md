---
id: work-folder-per-person
title: Folder per person on a shared PC
category: productivity
tags: [shared-pc, folders, separation, profiles, permissions, claude-sessions]
summary: Keep each person's projects, notes and Claude sessions apart on one shared PC and account, with per-person folders and clear naming.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Folder per person on a shared PC

**Use when:** two or more people share one computer and even one Windows or Claude account, and their work must not mix.

## Quick start (ask first: creates folders)
```powershell
$root = 'D:\Work'
foreach ($p in 'Sara','Omar') {
  foreach ($sub in 'projects','notes','downloads','archive') {
    New-Item -ItemType Directory -Force -Path (Join-Path $root "$p\$sub") | Out-Null
  }
  Set-Content (Join-Path $root "$p\README.md") "# $p`nOwner: $p. Do not edit without asking $p." -Encoding utf8
}
Get-ChildItem $root -Directory
```
macOS or Linux: `mkdir -p ~/Work/{Sara,Omar}/{projects,notes,downloads,archive}`.

## Core moves
- Start every session by asking who is working ("Sara or Omar?") when it is not already clear, and work only inside that person's folder.
- Name sessions and chats with the owner first: `Sara - store theme`, `Omar - math homework`.
- Never edit another person's files unless that person asked for it in the session.
- Each person has their own `notes/log.md` and project `CLAUDE.md` (`work-project-notes`).
- Shared assets (fonts, brand kit) live in `D:\Work\Shared\` and are read-only by convention.

## Stronger separation (optional)
- Separate Windows accounts give real isolation (files, browser sign-ins, Git identities). Creating them is done by the PC owner in Settings > Accounts > Other users (ask first; the owner sets passwords).
- Per-folder Git identity without separate accounts, in `~/.gitconfig`:
```ini
[includeIf "gitdir/i:D:/Work/Sara/"]
    path = D:/Work/Sara/.gitconfig
[includeIf "gitdir/i:D:/Work/Omar/"]
    path = D:/Work/Omar/.gitconfig
```
with `[user] name = Sara` and `email = sara@example.com` in each included file (ask first).
- Separate browser profiles per person (Chrome or Edge profiles), so GitHub and email sign-ins never mix.
- NTFS permissions can lock a folder to one Windows account only: `icacls "D:\Work\Sara" /inheritance:r /grant:r "PC\sara:(OI)(CI)F"` (ask first; only meaningful with separate accounts).

## Pitfalls
- Saving into the shared Desktop or Downloads, where files get mixed. Point each person's tools at their own `downloads` folder.
- One Git identity for everyone makes commits look like they came from the wrong person. Use `includeIf`.
- Deleting "old stuff" that belongs to the other person. Archive only inside your own folder.

## Done when
- [ ] Each person has their own folder tree with a README naming the owner.
- [ ] Sessions are named with the owner's name.
- [ ] Git identity and browser profile match the person working.
- [ ] No files were changed outside the current person's folder.
