---
id: pc-firewall-review
title: Firewall rules review
category: pc-care
tags: [windows, firewall, netfirewallrule, ports, ufw, hardening]
summary: Verify every firewall profile is on, list inbound allow rules and listening ports, and close exposures with backed-up, reversible changes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Firewall rules review

**Use when:** hardening a PC, after installing servers or games that opened ports, or when an app asks for firewall access the user did not expect.

## Quick start (elevated, read only)
```powershell
Get-NetFirewallProfile | Select-Object Name, Enabled, DefaultInboundAction, DefaultOutboundAction, LogBlocked

# Enabled inbound allow rules, with program and ports
Get-NetFirewallRule -Enabled True -Direction Inbound -Action Allow | ForEach-Object {
  $p = $_ | Get-NetFirewallPortFilter; $a = $_ | Get-NetFirewallApplicationFilter; $ad = $_ | Get-NetFirewallAddressFilter
  [pscustomobject]@{ Rule = $_.DisplayName; Profile = $_.Profile; Proto = $p.Protocol; Port = $p.LocalPort
    Remote = $ad.RemoteAddress; Program = $a.Program }
} | Where-Object { $_.Program -notlike '*\Windows\System32\*' } | Format-Table -Wrap

# What is actually listening
Get-NetTCPConnection -State Listen | Select-Object LocalAddress, LocalPort,
  @{n='Process';e={(Get-Process -Id $_.OwningProcess -ErrorAction SilentlyContinue).Name}} | Sort-Object LocalPort
```

## Core moves
- Baseline: all three profiles (Domain, Private, Public) `Enabled = True`, inbound default `Block`, outbound `Allow`.
- Turn on any profile that is off: `Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled True` (ask first).
- Risky findings: rules with `Profile Any` or `Public` plus `Remote Any` for RDP (3389), SMB (445), databases (1433, 3306, 5432, 27017), dev servers (3000, 5173, 8080) or remote tools.
- Back up before editing: `netsh advfirewall export "$env:USERPROFILE\Desktop\firewall-backup.wfw"`. Restore with `netsh advfirewall import` (ask first).
- Disable, do not delete: `Disable-NetFirewallRule -DisplayName 'Some App'` (ask first). Limit a dev server to Private networks: `Set-NetFirewallRule -DisplayName 'Node.js' -Profile Private` (ask first).
- Block one program outbound: `New-NetFirewallRule -DisplayName 'Block app' -Direction Outbound -Program 'C:\Path\app.exe' -Action Block` (ask first).
- Log dropped packets for troubleshooting: `Set-NetFirewallProfile -All -LogBlocked True -LogFileName '%systemroot%\system32\LogFiles\Firewall\pfirewall.log'` (ask first).
- Bind dev servers to `127.0.0.1` instead of `0.0.0.0` so no rule is needed at all.
- macOS: `/usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate` and `--listapps`. Linux: `sudo ufw status verbose`, `sudo ss -tulpn`; enable with `sudo ufw default deny incoming && sudo ufw enable` (ask first; allow SSH first on remote machines).

## Pitfalls
- Disabling the firewall to "test" and forgetting to re-enable it. Never disable whole profiles; add a narrow rule instead.
- Third-party security suites replace Windows Firewall; review rules in that product.
- Removing rules for Windows features (Core Networking, mDNS) breaks discovery and networking.

## Done when
- [ ] All profiles are on with inbound default Block.
- [ ] Inbound allow rules and listening ports are listed and each has a reason.
- [ ] Risky exposures were narrowed or disabled with a backup saved.
