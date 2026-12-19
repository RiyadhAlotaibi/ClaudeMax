---
id: sec-endpoint-detection-basics
title: Endpoint Detection Basics
category: security
tags: [edr, sysmon, detection, windows]
summary: Collect useful endpoint telemetry with Sysmon and native logs, forward it centrally, and spot common attacker behaviour.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Endpoint Detection Basics

**Use when:** Setting up visibility on Windows or Linux endpoints you manage when there is no full EDR, or tuning an EDR's data.

## Quick start
```powershell
# Sysmon with a community config (download from the official Sysinternals site, ask first)
Sysmon64.exe -accepteula -i sysmonconfig.xml
# Query recent process creations (Event ID 1) with command lines
Get-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-Sysmon/Operational'; Id=1} -MaxEvents 20 |
  ForEach-Object { $_.Properties[10].Value }
```
```bash
# Linux: auditd rule to log every exec (ask first)
sudo auditctl -a always,exit -F arch=b64 -S execve -k exec
sudo ausearch -k exec -ts recent | tail
```

## Core moves
- Start from SwiftOnSecurity or Olaf Hartong sysmon-modular configs; they filter noise already.
- Key Sysmon events: 1 process create, 3 network connect, 11 file create, 13 registry set, 22 DNS query.
- Enable Windows event sources: 4624/4625 logons, 4688 process creation with command line, 4720 user created, 4732 added to local group, 7045 service installed, 4104 PowerShell script block.
- Forward with Windows Event Forwarding, Winlogbeat, Elastic Agent or Wazuh agent to one central store.
- Baseline normal: list parent-child pairs for a week; Word spawning `powershell.exe` or `cmd.exe` is rarely normal.
- Watch persistence spots: Run keys, scheduled tasks (`schtasks /query /fo LIST /v`), services, WMI subscriptions, startup folders.
- Write detections as Sigma rules (sec-sigma-rules) and map them to ATT&CK (sec-mitre-attack-mapping).
- Free open stacks for small teams: Wazuh, Velociraptor for live response on your own hosts.

## Pitfalls
- Collecting everything without filtering fills storage in days; tune the config.
- Logs only stored locally get wiped by attackers; forward in near real time.
- No time sync; correlation fails when clocks drift.
- Alerts with no runbook; write one action plan per alert.

## Done when
- [ ] Sysmon or EDR telemetry arrives centrally from every managed endpoint.
- [ ] Process command lines and PowerShell script blocks are logged.
- [ ] At least five behavioural detections are live and tested.
- [ ] Each alert links to a short response runbook.
