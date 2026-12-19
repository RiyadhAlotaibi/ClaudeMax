---
id: sec-sigma-rules
title: Log Monitoring with Sigma Rules
category: security
tags: [sigma, siem, detection-engineering, logs]
summary: Write vendor-neutral Sigma detection rules, convert them to Splunk, Elastic, Sentinel or Loki queries, and test them against logs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Log Monitoring with Sigma Rules

**Use when:** Building detections for a SIEM or log platform and you want rules that are portable, reviewable and version controlled.

## Quick start
```yaml
title: Office Application Spawning Shell
id: 6b1c7a0e-3f7d-4c1e-9a7b-2d9d0f0c1a11
status: experimental
logsource: { product: windows, category: process_creation }
detection:
  selection:
    ParentImage|endswith: ['\winword.exe', '\excel.exe', '\powerpnt.exe', '\outlook.exe']
    Image|endswith: ['\cmd.exe', '\powershell.exe', '\pwsh.exe', '\wscript.exe', '\mshta.exe']
  condition: selection
falsepositives: [Approved macros that launch scripts]
level: high
tags: [attack.execution, attack.t1204.002]
```

## Core moves
- Install the CLI (ask first): `pip install sigma-cli`, then add a backend: `sigma plugin install splunk` (or `elasticsearch`, `microsoft365defender`, `loki`).
- Convert: `sigma convert -t splunk -p sysmon rules/office_shell.yml`; for Elastic `-t lucene -p ecs_windows`.
- Start from SigmaHQ's public rule repository and adopt rules for your log sources instead of writing from zero.
- One behaviour per rule, a clear `falsepositives` field and an ATT&CK tag.
- Use modifiers: `|contains`, `|endswith`, `|re`, `|all`, `|base64offset`; keep conditions readable (`selection and not filter`).
- Lint in CI: `sigma check rules/` so broken YAML never deploys.
- Test each rule against recorded benign logs (should be silent) and a safe simulation such as Atomic Red Team tests on a lab machine you own.

## Pitfalls
- Rules that depend on fields your logs do not have (no command line logging) never fire; check log sources first.
- `contains` on very common strings floods the SOC; add filters for known good parents and paths.
- Converting without the right pipeline maps field names wrong (Image vs process.executable).
- Leaving status `experimental` forever; promote rules after a tuning week.

## Done when
- [ ] Rules live in git, linted in CI, converted automatically to your SIEM.
- [ ] Each rule has ATT&CK tags, level and false positives documented.
- [ ] Every rule was tested with a benign and a simulated positive sample.
- [ ] Alert volume per rule is reviewed weekly.
