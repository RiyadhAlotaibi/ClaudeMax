---
id: db-arabic-search-collation
title: Arabic text search and collation
category: databases
tags: [arabic, collation, normalization, search, icu, unicode]
summary: Make Arabic search and sorting work with letter normalization, diacritic removal, ICU collations and normalized search columns.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Arabic text search and collation

**Use when:** users search Arabic names, products or articles and expect "احمد" to find "أحمد",
"مدرسة" to find "مدرسه", and lists to sort in proper Arabic order.

## Quick start: Normalization rules
| Input | Normalize to | Why |
| --- | --- | --- |
| أ إ آ ٱ | ا | users rarely type hamza forms consistently |
| ى | ي | final alef maqsura vs ya mix ups |
| ة | ه | ta marbuta often typed as ha |
| tashkeel U+064B to U+0652, tatweel U+0640 | removed | decoration, not meaning for search |
| ٠ to ٩ | 0 to 9 | Arabic Indic digits in phone numbers and codes |

Keep the original text for display and store a normalized copy for search.

## Snippet: Postgres
```sql
CREATE OR REPLACE FUNCTION ar_normalize(t text) RETURNS text
LANGUAGE sql IMMUTABLE PARALLEL SAFE AS $$
  SELECT translate(
    regexp_replace(t, '[ً-ْـ]', '', 'g'),
    'أإآٱىة٠١٢٣٤٥٦٧٨٩',
    'اااايه0123456789')
$$;
ALTER TABLE product ADD COLUMN name_norm text
  GENERATED ALWAYS AS (ar_normalize(name_ar)) STORED;
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX product_name_norm_trgm ON product USING gin (name_norm gin_trgm_ops);

SELECT name_ar FROM product
WHERE name_norm ILIKE '%' || ar_normalize($1) || '%'
ORDER BY similarity(name_norm, ar_normalize($1)) DESC LIMIT 20;

-- proper Arabic sort order with ICU
SELECT name_ar FROM product ORDER BY name_ar COLLATE "ar-x-icu";
```

## Core moves
- Apply the same normalization to stored text and to the user's query, in one shared function.
- Postgres ICU nondeterministic collation for accent and case insensitive equality:
  `CREATE COLLATION ar_ci (provider = icu, locale = 'ar-u-ks-level1', deterministic = false);`
  (`LIKE` on nondeterministic collations needs Postgres 18+).
- Full text: check `\dF` for an `arabic` configuration; otherwise use `simple` on the
  normalized column.
- MySQL: `utf8mb4_0900_ai_ci` ignores diacritics at comparison time; still normalize hamza and ta
  marbuta yourself.
- SQL Server: `Arabic_100_CI_AI` collation with `NVARCHAR` columns.
- Elasticsearch and OpenSearch: the built in `arabic` analyzer applies `arabic_normalization`
  and a light stemmer; Meilisearch tokenizes Arabic out of the box.
- Search both scripts for brand names: add synonyms such as "ايفون" and "iphone".

## Pitfalls
- Normalizing the display column destroys correct spelling; normalize a copy only.
- Over normalizing ة to ه in names users read back can look wrong; use it for matching only.
- Mixed digits: a phone stored with ٠٥ never matches 05 without digit folding.
- Right to left issues are display problems, not storage problems; store logical order text.

## Done when
- [ ] Searches with and without hamza, tashkeel and ta marbuta return the same rows.
- [ ] Arabic Indic and Latin digits match each other.
- [ ] Lists sort with an Arabic aware collation.
- [ ] Tests cover at least 10 real Arabic query pairs.
