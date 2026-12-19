---
id: pc-ram-cpu-diagnosis
title: RAM and CPU diagnosis
category: pc-care
tags: [performance, cpu, ram, memory-leak, get-counter, mdsched, thermal]
summary: Find what eats CPU and memory, sample counters over time, detect leaks and throttling, and test RAM for hardware faults.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# RAM and CPU diagnosis

**Use when:** the PC is slow, fans run constantly, apps freeze, or random blue screens hint at bad memory.

## Quick start (Windows, read only)
```powershell
# Top CPU and memory processes
Get-Process | Sort-Object CPU -Descending | Select-Object -First 10 Name, Id, CPU,
  @{n='RAM_MB';e={[math]::Round($_.WorkingSet64/1MB)}}
Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 10 Name, Id,
  @{n='RAM_MB';e={[math]::Round($_.WorkingSet64/1MB)}}

# 10 samples, 2 seconds apart
Get-Counter '\Processor(_Total)\% Processor Time','\Memory\Available MBytes','\Memory\Pages/sec',
  '\Processor Information(_Total)\% Processor Performance' -SampleInterval 2 -MaxSamples 10
```

## Reading the numbers
- CPU above 80 percent for minutes with one process on top: that process is the cause. Check its path and signer before killing.
- Available MBytes under 10 percent of RAM plus high Pages/sec (over 1000 sustained): RAM pressure, the PC is paging to disk.
- `% Processor Performance` well below 100 while the CPU is busy: thermal or power throttling. Check the power plan, clean vents, and check temps with HWiNFO (`winget install REALiX.HWiNFO`, ask first).
- A process whose RAM grows steadily over an hour without dropping is leaking; restart it and report to the vendor.

## Core moves
- Kill a runaway process only after confirming it is not unsaved work: `Stop-Process -Id 1234` (ask first).
- Service hosts: map `svchost` PIDs to services with `Get-CimInstance Win32_Service | Where-Object ProcessId -eq 1234 | Select-Object Name, DisplayName`.
- Full built-in report: `perfmon /report` (60 second System Diagnostics report).
- RAM hardware test: `mdsched.exe` (ask first; reboots into a test of 10 to 30 minutes). Results after reboot:
  `Get-WinEvent -FilterHashtable @{LogName='System'; ProviderName='Microsoft-Windows-MemoryDiagnostics-Results'} | Select-Object -First 1 TimeCreated, Message`.
- Installed vs usable RAM: `Get-CimInstance Win32_PhysicalMemory | Select-Object Capacity, Speed, Manufacturer, PartNumber`.
- Linux: `top -o %CPU`, `free -h`, `vmstat 2 10`, `sudo memtester 1024M 1` (ask first). macOS: `top -o cpu`, `memory_pressure`, `vm_stat`.

## Pitfalls
- High memory "in use" is normal: Windows caches files in free RAM. Judge by Available MBytes and paging, not by the percentage alone.
- `MsMpEng` (Defender) and `SearchIndexer` spike after updates and settle within an hour.
- A crypto-miner hides by stopping when Task Manager opens. Sample with `Get-Counter` from a script, and run a Defender scan if CPU idles high.

## Done when
- [ ] The top CPU and memory consumers are named with evidence from sampled counters.
- [ ] Throttling or paging pressure is confirmed or ruled out.
- [ ] A RAM test result exists if crashes or corruption were reported.
- [ ] One concrete fix per finding was proposed.
