---
id: sec-home-office-network
title: Securing a Home or Small Office Network
category: security
tags: [network, router, small-office, segmentation]
summary: Harden a home or small office network: router admin, firmware, guest and IoT segmentation, DNS filtering and remote access.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Securing a Home or Small Office Network

**Use when:** Setting up or auditing the router and network for a home, family or small shop with a few PCs, phones, printers and cameras.

## Quick start
```powershell
# Read-only inventory from a Windows PC on the network
ipconfig /all | Select-String "Default Gateway|DNS Servers"
arp -a                                     # devices seen recently
Get-NetTCPConnection -State Listen | Select LocalAddress, LocalPort, OwningProcess | Sort LocalPort
Resolve-DnsName example.com -Server 1.1.1.2   # Cloudflare malware-blocking resolver test
```

## Core moves
- Change the router admin password to a unique long one and disable remote (WAN) administration.
- Update router firmware now and turn on auto-update; replace routers that no longer get updates.
- Disable WPS and UPnP unless a specific device truly needs UPnP.
- Three networks: main (PCs, phones), guest (visitors), IoT (cameras, TVs, smart plugs) with client isolation.
- Use a filtering DNS resolver on the router: Quad9 `9.9.9.9`, Cloudflare for Families `1.1.1.2`, or NextDNS / Pi-hole.
- No port forwarding for RDP, SMB, cameras or NAS; use a VPN (WireGuard, Tailscale) for remote access.
- Cameras and NAS: change default passwords, update firmware, disable cloud features you do not use.
- Keep a device list (name, owner, MAC, network) and review unknown devices monthly.

## Pitfalls
- ISP routers with default admin passwords printed on the sticker.
- Port-forwarded camera DVRs are among the most attacked devices online.
- Printers and smart TVs on the same network as the accounting PC.
- Forgetting to change Wi-Fi passwords after staff leave.

## Done when
- [ ] Router firmware is current and remote admin is off.
- [ ] Guest and IoT networks are separate from the main network.
- [ ] No inbound port forwards remain except a documented VPN.
- [ ] A device inventory exists and unknown devices are resolved.
