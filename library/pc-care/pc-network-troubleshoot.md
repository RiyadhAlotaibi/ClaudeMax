---
id: pc-network-troubleshoot
title: Network troubleshooting with ipconfig, DNS and netsh
category: pc-care
tags: [network, dns, ipconfig, netsh, test-netconnection, connectivity]
summary: Diagnose "no internet" layer by layer, from adapter to IP, gateway, DNS and port, then apply the smallest fix that works.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Network troubleshooting with ipconfig, DNS and netsh

**Use when:** websites do not load, one site fails, connections drop, or the PC says "No internet" while others are fine.

## Quick start: walk the layers (read only)
```powershell
Get-NetAdapter | Select-Object Name, Status, LinkSpeed, MacAddress          # 1. link up?
Get-NetIPConfiguration | Select-Object InterfaceAlias, IPv4Address, IPv4DefaultGateway, DNSServer  # 2. IP?
Test-NetConnection (Get-NetIPConfiguration | Where-Object IPv4DefaultGateway |
  Select-Object -First 1).IPv4DefaultGateway.NextHop                          # 3. router reachable?
Test-NetConnection 1.1.1.1                                                    # 4. internet by IP?
Resolve-DnsName github.com                                                    # 5. DNS works?
Resolve-DnsName github.com -Server 1.1.1.1                                    #    compare with public DNS
Test-NetConnection github.com -Port 443                                       # 6. HTTPS port open?
```
The first failing step is the layer to fix.

## Fixes by layer (smallest first)
- No link: check cable or Wi-Fi switch; restart the adapter: `Restart-NetAdapter -Name 'Wi-Fi'` (ask first).
- IP starts with `169.254`: DHCP failed. `ipconfig /release` then `ipconfig /renew` (ask first). Restart the router if all devices fail.
- Gateway fails but IP is valid: router or Wi-Fi issue; see `pc-wifi-report`.
- IP works, names fail: `ipconfig /flushdns` (ask first, harmless). If public DNS works but the default fails, the router DNS is broken; set DNS on the adapter: `Set-DnsClientServerAddress -InterfaceAlias 'Wi-Fi' -ServerAddresses 1.1.1.1,8.8.8.8` (ask first). Undo with `-ResetServerAddresses`.
- One site fails: check `C:\Windows\System32\drivers\etc\hosts` for entries (malware and old dev setups add them), proxy settings with `netsh winhttp show proxy`, and VPN or firewall rules.
- Deep reset when everything else fails: `netsh winsock reset` and `netsh int ip reset` (ask first, needs reboot), or Settings > Network > Advanced > Network reset (ask first; removes saved Wi-Fi and VPN adapters).

## Core moves
- Latency and loss per hop: `pathping -n 1.1.1.1` (takes about 5 minutes) or `tracert -d 1.1.1.1`.
- Who is using the network: `Get-NetTCPConnection -State Established | Group-Object OwningProcess | Sort-Object Count -Descending | Select-Object -First 10 Count, @{n='Proc';e={(Get-Process -Id $_.Name).Name}}`.
- macOS: `networksetup -getdnsservers Wi-Fi`, `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder` (ask first). Linux: `ip a`, `ip r`, `resolvectl status`, `resolvectl flush-caches` (ask first).

## Pitfalls
- Ping blocked by a firewall does not mean the host is down. Prefer `Test-NetConnection -Port`.
- VPN clients override DNS and routes. Disconnect the VPN before diagnosing home internet.
- Changing DNS on a company laptop can break internal names. Ask first and record the old values.

## Done when
- [ ] The failing layer is identified with the command output that proves it.
- [ ] The applied fix was the smallest one and was approved.
- [ ] All six checks pass afterwards.
