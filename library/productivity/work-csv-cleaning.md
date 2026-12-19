---
id: work-csv-cleaning
title: Cleaning CSV data
category: productivity
tags: [csv, pandas, data-cleaning, deduplicate, encoding, excel]
summary: Fix encodings, headers, whitespace, types, duplicates and invalid rows in CSV files with pandas or Miller, with a before and after report.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cleaning CSV data

**Use when:** an export from a store, CRM or form is messy (mixed encodings, duplicated customers, phone numbers in five formats) before analysis or import.

## Quick start (pandas)
```python
# pip install pandas   (ask first)
import pandas as pd
src = "customers_raw.csv"
df = pd.read_csv(src, encoding="utf-8-sig", dtype=str, keep_default_na=False)
report = {"rows_in": len(df)}

df.columns = (df.columns.str.strip().str.lower()
              .str.replace(r"[^\w]+", "_", regex=True).str.strip("_"))           # snake_case headers
df = df.apply(lambda s: s.str.strip().str.replace(r"\s+", " ", regex=True))      # whitespace
df["email"] = df["email"].str.lower()
digits = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")                               # Arabic-Indic digits
df["phone"] = (df["phone"].str.translate(digits).str.replace(r"\D", "", regex=True)
               .str.replace(r"^(00966|966|0)?(5\d{8})$", r"+966\2", regex=True))   # Saudi mobile to E.164
df["created_at"] = pd.to_datetime(df["created_at"], errors="coerce", dayfirst=True)
df["total"] = pd.to_numeric(df["total"].str.replace(",", ""), errors="coerce")

bad = df[df["email"].eq("") | ~df["email"].str.contains("@") | df["created_at"].isna()]
df = df.drop(bad.index).drop_duplicates(subset=["email"], keep="last")
report |= {"rows_bad": len(bad), "rows_out": len(df)}

df.to_csv("customers_clean.csv", index=False, encoding="utf-8-sig")
bad.to_csv("customers_rejected.csv", index=False, encoding="utf-8-sig")
print(report)
```

## Miller one-liners
```bash
mlr --icsv --opprint head -n 5 then put -q 'tee > "sample.csv", $*' raw.csv     # peek
mlr --csv clean-whitespace then uniq -a raw.csv > dedup.csv                    # trim and exact dedupe
mlr --icsv --opprint count-distinct -f city raw.csv                            # spot spelling variants
```

## Core moves
- Read everything as strings first (`dtype=str`) so leading zeros and IDs survive; convert columns deliberately.
- Detect encoding issues: mojibake like `Ø§Ù„` means UTF-8 read as Latin-1. Re-read with `encoding="utf-8"`; for old Arabic Windows files try `cp1256`.
- Delimiter unknown: `pd.read_csv(src, sep=None, engine="python")` sniffs commas, semicolons and tabs.
- Keep rejected rows in their own file with a reason column rather than silently dropping them.
- Dedupe on a normalized key (lower-cased email, E.164 phone), and decide which record wins (`keep="last"` for newest).
- Output `utf-8-sig` when the file will be opened in Excel, so Arabic shows correctly.

## Pitfalls
- Opening and saving in Excel before cleaning converts IDs to scientific notation and dates to local formats. Clean the raw file.
- `dayfirst` matters: `03/04/2026` is 3 April in Saudi formats, 4 March in US formats. Check a sample.
- Cleaning personal data: keep it local, do not upload it to web converters.

## Done when
- [ ] Rows in, rows out and rows rejected are reported.
- [ ] Headers, types, phones, emails and dates follow one format.
- [ ] Duplicates are removed with a stated rule.
- [ ] The clean file opens correctly in Excel with Arabic intact.
