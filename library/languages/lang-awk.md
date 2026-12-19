---
id: lang-awk
title: AWK
category: languages
tags: [awk, gawk, text-processing, csv, logs, one-liners]
summary: Slice, filter and summarise text, logs and CSV with AWK and gawk: fields, patterns, associative arrays and printf reports.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# AWK

**Use when:** a column-oriented text file (logs, CSV, TSV, command output) needs filtering, aggregation or reformatting faster than writing a script.

## Quick start
```bash
awk --version                 # gawk prints GNU Awk x.y; macOS ships BWK awk
awk -F, 'NR > 1 { print $2 }' orders.csv              # second column, skip header
awk '$9 >= 500 { c++ } END { print c+0 }' access.log  # count 5xx responses
awk -f report.awk data.tsv
gawk --lint -f report.awk data.tsv                     # warnings for suspicious code
```

## Snippet
```awk
# report.awk: revenue per channel from "date,channel,amount" CSV
BEGIN {
    FS = ","; OFS = "\t"
    print "channel", "orders", "revenue"
}
NR == 1 { next }                       # skip header
$3 ~ /^[0-9]+(\.[0-9]+)?$/ {
    orders[$2]++
    revenue[$2] += $3
    total += $3
}
END {
    for (ch in revenue)
        printf "%s\t%d\t%.2f\n", ch, orders[ch], revenue[ch]
    printf "TOTAL\t\t%.2f\n", total
}
```
```bash
awk -f report.awk sales.csv | sort -t$'\t' -k3,3nr
```

## Core moves
- Program shape: `pattern { action }`; a missing pattern matches every line, a missing action prints the line.
- Built-ins: `$0` whole line, `$1..$NF` fields, `NR` line number, `FNR` per file, `NF` field count.
- Set separators in `BEGIN` (`FS`, `OFS`) or with `-F`; assigning any field rebuilds `$0` with `OFS`.
- Pass shell values with `-v limit="$LIMIT"`, never by splicing them into the program text.
- Associative arrays for grouping: `sum[$1] += $2`, iterate with `for (k in sum)`.
- `printf` for aligned reports; `sprintf` to build strings; `tolower`, `substr`, `split`, `gsub`.
- gawk extras: `-i inplace` edit, `--csv` (5.3+) for quoted CSV, `asort` and `PROCINFO["sorted_in"]` for ordered loops.

## Pitfalls
- Plain `FS=","` breaks on quoted CSV fields containing commas; use `gawk --csv` or a real CSV tool.
- `for (k in arr)` order is unspecified; pipe to `sort` or set `PROCINFO["sorted_in"]` in gawk.
- Uninitialised variables are both `""` and `0`; print counts as `c+0` so empty shows as 0.
- Comparing `$1 > $2` is string comparison if either looks non-numeric; force numbers with `+0`.
- On Windows CMD single quotes do not quote; put the program in a `.awk` file and use `-f`.

## Done when
- [ ] Output checked against a known small sample by hand.
- [ ] Header and blank lines handled (`NR==1 { next }`, `NF==0 { next }`).
- [ ] Works with the target awk (gawk, mawk or BWK) or requires gawk explicitly.
- [ ] Shell variables passed only through `-v`.
