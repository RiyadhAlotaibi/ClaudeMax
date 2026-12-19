---
id: sec-incident-response-runbook
title: Incident Response Runbook
category: security
tags: [incident-response, runbook, forensics, nist]
summary: Handle a security incident end to end: triage, contain, preserve evidence, eradicate, recover, notify and learn, with checklists.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Incident Response Runbook

**Use when:** Something suspicious happened (leaked key, defaced site, malware alert, data exposure) or you are writing the runbook before it does.

## Quick start
```text
T+0   Declare: open #inc-YYYYMMDD channel, name an incident lead and a scribe, start a timeline doc.
T+15  Triage: what is affected, is it ongoing, is personal or payment data involved? Severity 1-4.
T+30  Contain (ask first for each step): revoke keys, disable accounts, isolate hosts (network only, keep powered on),
      block IPs at WAF, put site in maintenance mode.
T+60  Preserve: snapshot disks/VMs, export logs (web, auth, cloud audit) to write-once storage, hash them.
Then  Eradicate -> Recover -> Monitor 2 weeks -> Notify -> Post-incident review within 5 working days.
```

## Core moves
- Follow NIST SP 800-61 phases: Preparation, Detection and Analysis, Containment, Eradication and Recovery, Post-incident activity.
- Keep a contact sheet offline: lead, legal, hosting, payment provider, registrar, DPO, and regulator contacts (SDAIA for PDPL, NCA).
- Preserve before you clean: `aws ec2 create-snapshot`, Azure disk snapshot, or a memory capture with your own forensic tooling on your own hosts.
- Record evidence hashes: `sha256sum evidence/* > hashes.txt` and keep chain-of-custody notes (who, when, what).
- Rotate all credentials that touched the affected system, not just the one you know leaked.
- Rebuild compromised hosts from known-good images instead of cleaning them.
- Notification clocks: PDPL requires notifying SDAIA within 72 hours of becoming aware of a breach that may harm individuals; GDPR is also 72 hours.
- Blameless review: timeline, root cause, what worked, action items with owners and dates.

## Pitfalls
- Powering off machines destroys memory evidence; isolate the network instead.
- Discussing the incident in channels the attacker may read (compromised email); use an out-of-band channel.
- Declaring victory early; attackers often keep a second foothold, monitor closely for two weeks.
- Deleting logs or files during cleanup before copying them.

## Done when
- [ ] Runbook, contact sheet and severity matrix exist and are printed or stored offline.
- [ ] A tabletop exercise was run in the last 6 months.
- [ ] Evidence collection steps are scripted and tested.
- [ ] Post-incident reviews produce tracked action items.
