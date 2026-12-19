---
id: work-format-conversion
title: Converting between JSON, YAML, CSV and XML
category: productivity
tags: [json, yaml, csv, xml, jq, yq, conversion]
summary: Convert data between JSON, YAML, CSV, TOML and XML with jq, yq, Miller, PowerShell or Python, keeping types, order and encoding intact.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Converting between JSON, YAML, CSV and XML

**Use when:** a config must move from YAML to JSON, an API export needs to become a spreadsheet, or an XML feed must become JSON.

## Quick start: command-line tools
```bash
# yq (mikefarah v4) handles YAML, JSON, XML, CSV, TOML
yq -o=json '.' config.yaml > config.json
yq -P '.' data.json > data.yaml                         # -P pretty YAML
yq -p=xml -o=json '.' feed.xml > feed.json
# jq: JSON array of objects to CSV
jq -r '(.[0] | keys_unsorted) as $k | $k, (.[] | [.[$k[]]]) | @csv' users.json > users.csv
# Miller: CSV <-> JSON with types
mlr --icsv --ojson cat orders.csv > orders.json
mlr --ijson --ocsv cat orders.json > orders.csv
```

## PowerShell (built in)
```powershell
Get-Content users.json -Raw | ConvertFrom-Json | Export-Csv users.csv -NoTypeInformation -Encoding UTF8
Import-Csv orders.csv | ConvertTo-Json -Depth 5 | Set-Content orders.json -Encoding utf8
[xml]$x = Get-Content feed.xml -Raw; $x.rss.channel.item | Select-Object title, link, pubDate | ConvertTo-Json
```

## Python (when logic is needed)
```python
import csv, json, yaml        # pip install pyyaml  (ask first)
rows = list(csv.DictReader(open("orders.csv", encoding="utf-8-sig")))
for r in rows: r["qty"] = int(r["qty"]); r["price"] = float(r["price"])     # restore types
json.dump(rows, open("orders.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
yaml.safe_dump(rows, open("orders.yaml", "w", encoding="utf-8"), allow_unicode=True, sort_keys=False)
```

## Core moves
- CSV is flat: nested JSON must be flattened first (`mlr --ijson --ocsv flatten`, or `pandas.json_normalize`) and gets column names like `address.city`.
- CSV has no types: numbers, booleans and dates come back as strings; convert explicitly.
- Keep key order (`sort_keys=False`, `keys_unsorted`) so diffs stay small.
- Arabic text: `ensure_ascii=False` in Python, `allow_unicode=True` in YAML, and `utf-8-sig` when Excel must open the CSV.
- YAML gotchas: `no`, `on`, `yes` and `08` can be parsed as booleans or numbers by YAML 1.1 parsers; quote such values.
- Validate the output: `jq empty out.json`, `yq '.' out.yaml > /dev/null`, row counts equal before and after.

## Pitfalls
- `ConvertTo-Json` in PowerShell 5.1 defaults to depth 2 and silently truncates nested objects. Always pass `-Depth`.
- Using `yaml.load` without `safe_` on untrusted input executes tags. Use `safe_load`.
- XML attributes and repeated elements map ambiguously to JSON; check yq's `+@attr` and array output on a sample first.

## Done when
- [ ] Output parses with a validator for its format.
- [ ] Record counts and a sample of values match the source.
- [ ] Types, key order and non-ASCII text are preserved.
