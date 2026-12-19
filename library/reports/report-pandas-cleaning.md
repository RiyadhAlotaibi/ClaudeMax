---
id: report-pandas-cleaning
title: Data Cleaning with pandas
category: reports
tags: [pandas, python, data-cleaning, arabic, phone, dates]
summary: Clean messy exports with pandas: types, duplicates, Arabic text and digits, Saudi phone numbers, dates and outliers, with a cleaning log.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Data Cleaning with pandas

**Use when:** before any analysis or report built on CSV or Excel exports from stores, forms or spreadsheets.

## Quick start
```python
import pandas as pd, re
df = pd.read_csv("orders.csv", dtype=str, encoding="utf-8-sig")   # read all as text first
log = {"rows_in": len(df)}

df.columns = (df.columns.str.strip().str.lower().str.replace(r"[^\w]+", "_", regex=True))
AR_DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹", "01234567890123456789")
def norm_text(s):
    if pd.isna(s): return s
    s = s.translate(AR_DIGITS).strip()
    s = re.sub("[إأآ]", "ا", s).replace("ى", "ي").replace("ـ", "")     # normalise for matching only
    return re.sub(r"\s+", " ", s)
df["city_key"] = df["city"].map(norm_text)

def ksa_phone(p):
    d = re.sub(r"\D", "", str(p).translate(AR_DIGITS))
    d = re.sub(r"^(00966|966|0)", "", d)
    return "+966" + d if re.fullmatch(r"5\d{8}", d) else None
df["phone"] = df["phone"].map(ksa_phone)

df["total"] = pd.to_numeric(df["total"].str.replace(r"[^\d.\-]", "", regex=True), errors="coerce")
df["created_at"] = pd.to_datetime(df["created_at"], errors="coerce", dayfirst=True)
before = len(df); df = df.drop_duplicates(subset="order_id", keep="last"); log["dupes"] = before - len(df)
log["bad_dates"] = int(df.created_at.isna().sum()); log["bad_phones"] = int(df.phone.isna().sum())
q1, q3 = df.total.quantile([.25, .75]); df["outlier"] = df.total > q3 + 3 * (q3 - q1)
log["rows_out"] = len(df); print(log)
df.to_parquet("orders_clean.parquet")
```

## Core moves
- Read everything as `str` first, then convert column by column with `errors="coerce"` and count the NaNs you created.
- `encoding="utf-8-sig"` strips the BOM that Excel adds to Arabic CSVs.
- Convert Arabic-Indic and Persian digits before parsing numbers or phones.
- Normalise Arabic only in a key column for matching (alef forms, ya, tatweel). Keep the original text for display.
- Map city spellings to one canonical list: "الرياض", "Riyadh", "riyadh city" become "Riyadh".
- Flag outliers instead of deleting them; decide with the owner.
- Keep a cleaning log (rows in, duplicates, invalid values, rows out) and put it in the report appendix.
- Save cleaned data as Parquet to keep types.

## Pitfalls
- `dayfirst` guessing on mixed formats. If formats vary, parse each known format explicitly with `format=`.
- Dropping rows with any NaN (`dropna()`) silently removes half the data. Drop by specific columns only.
- Treating `0` and missing as the same in totals.

## Done when
- [ ] Every column has the right dtype.
- [ ] Duplicates, invalid phones and dates are counted in a log.
- [ ] Canonical city and category values are applied.
- [ ] Clean file saved and the raw file untouched.
