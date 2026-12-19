---
id: sec-mitre-attack-mapping
title: MITRE ATT&CK Mapping for Detections
category: security
tags: [mitre-attack, detection, coverage, threat-intel]
summary: Map existing detections and controls to MITRE ATT&CK techniques, visualize coverage in ATT&CK Navigator, and plan the gaps.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# MITRE ATT&CK Mapping for Detections

**Use when:** You need to show what your monitoring covers, prioritize the next detections, or report security coverage to management.

## Quick start
```python
# Build an ATT&CK Navigator layer from Sigma rule tags
import json, pathlib, yaml
scores = {}
for p in pathlib.Path("rules").rglob("*.yml"):
    for t in yaml.safe_load(p.read_text(encoding="utf-8")).get("tags", []):
        if t.startswith("attack.t"):
            tid = t.split(".", 1)[1].upper()
            scores[tid] = scores.get(tid, 0) + 1
layer = {"name": "Detection coverage", "domain": "enterprise-attack", "versions": {"layer": "4.5"},
         "techniques": [{"techniqueID": k, "score": v} for k, v in scores.items()],
         "gradient": {"colors": ["#ffffff", "#22C9A0"], "minValue": 0, "maxValue": 3}}
json.dump(layer, open("coverage_layer.json", "w"), indent=2)
```

## Core moves
- Tag every detection with tactic and technique ids (e.g. `attack.persistence`, `attack.t1053.005` scheduled task).
- Load the JSON layer in ATT&CK Navigator (mitre-attack.github.io/attack-navigator) to see a heatmap of coverage.
- Prioritize by threat: pick 2 to 4 groups that target your sector or region and overlay their techniques as a second layer.
- Coverage is not binary: score 1 = logs exist, 2 = detection exists, 3 = detection tested and tuned.
- Common high-value starting techniques: T1059 command interpreters, T1053 scheduled task, T1547 run keys, T1003 credential dumping, T1486 data encrypted for impact.
- Use MITRE D3FEND to map defensive controls (hardening, isolation) alongside detections.
- Review the map each quarter and after every incident.

## Pitfalls
- Chasing 100 percent coverage; many techniques are noisy or irrelevant to your environment.
- Counting a rule as coverage without testing it.
- Mapping only to tactics; technique and sub-technique level is what makes gaps actionable.
- Ignoring data source gaps: no detection is possible without the logs.

## Done when
- [ ] Every detection carries ATT&CK technique tags.
- [ ] A Navigator layer shows current coverage with tested scores.
- [ ] Top 10 gap techniques for your threat profile are in the backlog.
- [ ] Map is updated after each incident and quarterly.
