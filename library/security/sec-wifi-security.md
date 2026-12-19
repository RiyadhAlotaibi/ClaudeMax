---
id: sec-wifi-security
title: Wi-Fi Security
category: security
tags: [wifi, wpa3, wireless, enterprise]
summary: Configure Wi-Fi with WPA3 or WPA2-AES, strong passphrases, PMF, guest isolation and WPA2/3-Enterprise for offices.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Wi-Fi Security

**Use when:** Setting up or auditing wireless networks at home, a shop or an office.

## Quick start
```powershell
# Check what security the current Windows connection uses (read-only)
netsh wlan show interfaces | Select-String "SSID|Authentication|Cipher"
netsh wlan show networks mode=bssid      # nearby networks and their auth types
```
```text
Target settings on the access point
Security: WPA3-Personal (SAE) or WPA2/WPA3 transition; never WEP, WPA, or TKIP
Passphrase: 4+ random words or 16+ random characters
PMF (802.11w): Required on WPA3, Optional in transition mode
WPS: Off     Guest SSID: client isolation On, separate VLAN, no access to LAN
```

## Core moves
- WPA3-Personal (SAE) resists offline dictionary attacks on the handshake; use transition mode if old devices must connect.
- WPA2 only with AES (CCMP); disable TKIP.
- Long passphrase: e.g. 5 random words; short passwords on WPA2 can be cracked offline from a captured handshake.
- Offices: WPA2/WPA3-Enterprise (802.1X) with RADIUS and per-user credentials or certificates, so leavers are removed individually.
- Enable client isolation on guest networks and rate limit them.
- Rotate the shared passphrase when staff leave or quarterly in shops; print the guest QR code instead of sharing the main one.
- Hide nothing: hidden SSIDs add no security and make clients probe for them everywhere.
- Watch for rogue access points with the same SSID; enterprise controllers can alert on them.

## Pitfalls
- Sharing the main network password with customers and delivery drivers.
- WPS PIN left on, which is brute-forceable.
- Old devices forcing the whole network down to WPA/TKIP; put them on a separate SSID or replace them.
- Assuming 'my Wi-Fi is private' and skipping HTTPS or VPN on public networks.

## Done when
- [ ] All SSIDs use WPA2-AES or WPA3; WEP, WPA and TKIP are off.
- [ ] WPS is disabled.
- [ ] Guest network is isolated from internal devices.
- [ ] Passphrase rotation schedule is set.
