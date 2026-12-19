---
id: sec-active-directory-hygiene
title: Active Directory Hygiene
category: security
tags: [active-directory, windows, identity, tiering]
summary: Reduce Active Directory attack paths: tiered admins, stale accounts, Kerberos settings, LAPS, and audits with PingCastle and BloodHound.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Active Directory Hygiene

**Use when:** Administering or auditing an on-premises or hybrid AD domain you are responsible for.

## Quick start
```powershell
# Read-only audits (RSAT ActiveDirectory module)
Search-ADAccount -AccountInactive -TimeSpan 90.00:00:00 -UsersOnly | Select Name, LastLogonDate
Get-ADGroupMember "Domain Admins" -Recursive | Select Name, SamAccountName
Get-ADUser -Filter {DoesNotRequirePreAuth -eq $true} | Select Name          # AS-REP roastable
Get-ADUser -Filter {ServicePrincipalName -like "*"} -Properties ServicePrincipalName, PasswordLastSet |
  Select Name, PasswordLastSet                                              # kerberoastable service accounts
Get-ADUser -Filter {PasswordNeverExpires -eq $true -and Enabled -eq $true} | Select Name
```

## Core moves
- Run PingCastle (`PingCastle.exe --healthcheck`) on your own domain quarterly and fix the top risk rules first.
- Use BloodHound Community Edition on your own domain to find attack paths to Domain Admins and cut them.
- Tier model: Tier 0 (DCs, AD admins) accounts never log on to workstations; separate admin accounts per tier.
- Keep Domain Admins near empty (2 to 4 break-glass plus named admins); put admins in Protected Users.
- Service accounts: use gMSA (`New-ADServiceAccount`) so passwords are 120 characters and auto-rotated (ask first).
- Remove `DoesNotRequirePreAuth`, disable RC4 for Kerberos where possible, require AES.
- Disable stale accounts after 90 days, delete after 180 (ask first); review weekly reports.
- Rotate the KRBTGT password twice (10+ hours apart) after any suspected compromise and yearly (ask first).

## Pitfalls
- Helpdesk accounts with rights over admin groups create shortcuts to Tier 0; check ACLs, not just group membership.
- Unconstrained delegation on servers; replace with constrained or resource-based delegation.
- GPP passwords in SYSVOL (`cpassword`); search and delete them.
- Print Spooler running on domain controllers; disable it.

## Done when
- [ ] PingCastle score improved and no critical rules remain.
- [ ] Domain Admins has only documented members, all in Protected Users.
- [ ] No stale enabled accounts older than 90 days.
- [ ] Service accounts use gMSA or 25+ character rotated passwords.
