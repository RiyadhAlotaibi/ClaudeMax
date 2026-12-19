---
id: pc-battery-report
title: Laptop battery health report
category: pc-care
tags: [battery, powercfg, laptop, energy-report, macos, linux]
summary: Generate a battery report, calculate wear from design versus full charge capacity, and find what drains the battery.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Laptop battery health report

**Use when:** battery life dropped, the laptop dies at 20 percent, or the user is deciding whether to replace the battery.

## Quick start (Windows)
```powershell
$out = "$env:USERPROFILE\Desktop\battery-report.html"
powercfg /batteryreport /output $out     # writes an HTML file, read only otherwise
Start-Process $out
```
Read the "Installed batteries" table: DESIGN CAPACITY and FULL CHARGE CAPACITY.
`Wear % = (1 - Full / Design) * 100`. Example: 37,000 of 50,000 mWh is 26 percent wear.

Pull the numbers without opening the HTML:
```powershell
powercfg /batteryreport /xml /output "$env:TEMP\b.xml" | Out-Null
$b = ([xml](Get-Content "$env:TEMP\b.xml")).BatteryReport.Batteries.Battery
'Design {0} mWh, Full {1} mWh, Wear {2:N1} %, Cycles {3}' -f $b.DesignCapacity, $b.FullChargeCapacity,
  ((1 - $b.FullChargeCapacity / $b.DesignCapacity) * 100), $b.CycleCount
```

## Core moves
- Verdict guide: under 20 percent wear is fine, 20 to 40 percent is noticeable, over 40 percent or a swollen case means replace (swelling is a safety issue: stop using it).
- Drain causes: `powercfg /energy /duration 60` (elevated) writes `energy-report.html` with errors and warnings. `powercfg /sleepstudy` shows what kept Modern Standby awake.
- Top power users now: Task Manager > Processes > Power usage column, or Settings > System > Power and battery > Battery usage.
- Charge limiting extends life: OEM tools (Lenovo Vantage Conservation Mode, Dell Power Manager, ASUS Battery Health Charging, Surface Smart Charging) cap at 60 to 80 percent for laptops that stay plugged in.
- macOS: `system_profiler SPPowerDataType | grep -E "Cycle Count|Condition|Maximum Capacity"`.
- Linux: `upower -i $(upower -e | grep BAT)` shows `energy-full`, `energy-full-design` and `capacity`.
- Calibration is rarely needed on modern lithium batteries; one full discharge per few months is enough if the percentage jumps.

## Pitfalls
- The report needs a laptop with a battery; desktops print "no batteries".
- Some firmware reports a fake design capacity equal to full charge (0 percent wear forever). Cross-check cycle count.
- Third-party "battery optimizer" apps add drain. Remove them rather than add more.

## Done when
- [ ] Design capacity, full charge capacity, wear percent and cycle count are reported.
- [ ] The top drain sources are listed with a fix for each.
- [ ] A clear verdict (keep, limit charge, replace) is given.
