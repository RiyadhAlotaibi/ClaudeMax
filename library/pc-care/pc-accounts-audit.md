---
id: pc-accounts-audit
title: User accounts and admin rights audit
category: pc-care
tags: [windows, accounts, administrators, uac, least-privilege, security]
summary: List local accounts and administrators, spot stale or unexpected admins, verify UAC, and move daily work to a standard account.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# User accounts and admin rights audit

**Use when:** a PC is shared, was bought used, was repaired by someone else, or after any compromise.

## Quick start (read only)
```powershell
Get-LocalUser | Select-Object Name, Enabled, LastLogon, PasswordRequired, PasswordLastSet, Description
Get-LocalGroupMember -Group Administrators | Select-Object Name, ObjectClass, PrincipalSource
whoami /groups | Select-String 'S-1-5-32-544'      # present means you are an admin
Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System' |
  Select-Object EnableLUA, ConsentPromptBehaviorAdmin, PromptOnSecureDesktop
```
On non-English Windows the group name differs; use the SID: `Get-LocalGroupMember -SID S-1-5-32-544`.

## What good looks like
- Built-in `Administrator` and `Guest`: `Enabled = False`.
- Exactly one or two named admin accounts that the owner recognizes.
- `PasswordRequired = True` for every enabled account.
- UAC: `EnableLUA = 1`, `ConsentPromptBehaviorAdmin = 5` (default) or `2` (always notify), `PromptOnSecureDesktop = 1`.
- No accounts unused for 90 days or more (`LastLogon`).

## Core moves
- Disable an unknown or stale account (reversible): `Disable-LocalUser -Name 'olduser'` (ask first).
- Remove admin rights: `Remove-LocalGroupMember -Group Administrators -Member 'username'` (ask first). Keep at least one working admin before doing this.
- Daily-use pattern: one admin account for installs, and a standard account for browsing and work. Create the standard account through Settings > Accounts > Other users so the user sets the password themselves (ask first).
- Re-enable UAC if off: `Set-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System' -Name EnableLUA -Value 1` (ask first, needs reboot).
- Recent logons for review: `Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624} -MaxEvents 50` (elevated); logon type 10 means remote desktop.
- Remote access exposure: `(Get-ItemProperty 'HKLM:\System\CurrentControlSet\Control\Terminal Server').fDenyTSConnections` (1 means RDP off).
- macOS: `dscl . -read /Groups/admin GroupMembership`. Linux: `getent group sudo wheel`, `lastlog | grep -v Never`.

## Pitfalls
- Never set, reset or type passwords for the user. They change passwords themselves in Settings.
- Removing your own admin rights in the middle of a session locks you out of the fix. Check `whoami` first.
- Microsoft accounts show as `MicrosoftAccount\email` in the admin group; that is normal, not an intruder.

## Done when
- [ ] Every account and admin member is listed and recognized by the owner.
- [ ] Built-in Administrator and Guest are disabled.
- [ ] UAC is on with prompts.
- [ ] Approved changes were made and at least one known admin still works.
