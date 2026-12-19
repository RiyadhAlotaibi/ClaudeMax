---
id: pc-wifi-report
title: Wi-Fi report and signal diagnosis
category: pc-care
tags: [wifi, wlan, netsh, signal, channel, disconnects]
summary: Generate the Windows WLAN report, read signal, rate and channel data, and find the cause of slow or dropping Wi-Fi.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Wi-Fi report and signal diagnosis

**Use when:** Wi-Fi disconnects, speeds are far below the plan, or one room has poor coverage.

## Quick start (Windows)
```powershell
netsh wlan show interfaces        # SSID, band, channel, signal %, receive and transmit rate
netsh wlan show networks mode=bssid   # nearby networks, their channels and signal
netsh wlan show wlanreport        # elevated; writes the HTML report below
Start-Process "C:\ProgramData\Microsoft\Windows\WlanReport\wlan-report-latest.html"
```
The report shows the last 3 days of sessions, disconnect reasons and a timeline of drops.

## Reading the numbers
- Signal: 80 to 100 percent excellent, 60 to 80 good, 40 to 60 fair (expect slowdowns), under 40 poor.
- Receive rate under 100 Mbps on 5 GHz or 6 GHz while close to the router: interference, old adapter driver, or a 2.4 GHz connection.
- Many networks on the same 2.4 GHz channel: move the router to 1, 6 or 11, whichever is least used. On 5 GHz pick a channel without neighbors at strong signal.
- Disconnect reasons in the report such as "The driver disconnected" point to the adapter driver; "Roamed" or "Signal lost" point to coverage.

## Core moves
- Update the Wi-Fi driver from the PC maker or Intel (`pc-driver-updates`).
- Power saving can drop connections: Device Manager > adapter > Power Management, untick "Allow the computer to turn off this device" (ask first).
- Forget and rejoin a broken profile: `netsh wlan delete profile name="HomeWiFi"` (ask first). The user re-enters the Wi-Fi password themselves.
- Live signal sampling every 2 seconds:
  `1..15 | ForEach-Object { (netsh wlan show interfaces) -match '^\s+Signal' ; Start-Sleep 2 }`
- Speed comparison: test wired versus Wi-Fi from the same spot. If wired is also slow, the problem is the ISP or router, not Wi-Fi.
- macOS: hold Option and click the Wi-Fi icon for RSSI, noise and channel; `sudo wdutil info` in Terminal. Linux: `nmcli dev wifi list`, `iw dev wlan0 link`.
- Saved profiles store passwords; viewing them in clear text is something the user does themselves, never paste them into chat.

## Pitfalls
- Band steering merges 2.4 and 5 GHz under one name; far rooms fall back to 2.4 GHz and look slow. Mesh or an access point fixes coverage, not settings.
- Microwave ovens, Bluetooth and USB 3 hubs interfere with 2.4 GHz.
- VPNs and antivirus web shields can cut throughput in half. Test with them paused only if the user agrees.

## Done when
- [ ] Signal, channel, band and link rate are reported for the problem location.
- [ ] Disconnect reasons from the WLAN report are summarized.
- [ ] A cause (coverage, interference, driver, ISP) is named with one concrete fix.
