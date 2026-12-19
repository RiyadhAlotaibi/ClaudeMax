---
id: db-full-text-search
title: Full text search inside the database
category: databases
tags: [full-text-search, tsvector, pg_trgm, fts5, mysql-fulltext, ranking]
summary: Add ranked full text and fuzzy search inside Postgres, MySQL or SQLite before reaching for a separate search engine.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Full text search inside the database

**Use when:** a site needs product, article or ticket search and the dataset is up to a few
million rows. For typo tolerant instant search or heavy faceting see db-meilisearch or
db-elasticsearch-opensearch.

## Quick start: Postgres
```sql
ALTER TABLE article ADD COLUMN search tsvector
  GENERATED ALWAYS AS (
    setweight(to_tsvector('simple', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(body, '')), 'B')
  ) STORED;
CREATE INDEX article_search_gin ON article USING gin (search);

SELECT id, title, ts_rank(search, q) AS rank
FROM article, websearch_to_tsquery('simple', $1) AS q
WHERE search @@ q
ORDER BY rank DESC LIMIT 20;

-- fuzzy and substring matching (typos, partial words)
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX article_title_trgm ON article USING gin (title gin_trgm_ops);
SELECT title FROM article WHERE title % $1 ORDER BY similarity(title, $1) DESC LIMIT 10;
```

## Snippet: MySQL and SQLite
```sql
-- MySQL InnoDB; use WITH PARSER ngram for languages without spaces
ALTER TABLE article ADD FULLTEXT INDEX ft_article (title, body);
SELECT id, MATCH(title, body) AGAINST ('+perfume -sample' IN BOOLEAN MODE) AS score
FROM article WHERE MATCH(title, body) AGAINST ('+perfume -sample' IN BOOLEAN MODE)
ORDER BY score DESC LIMIT 20;

-- SQLite FTS5
CREATE VIRTUAL TABLE article_fts USING fts5(title, body, content='article', content_rowid='id');
SELECT rowid, bm25(article_fts) AS score FROM article_fts
WHERE article_fts MATCH 'perfume NOT sample' ORDER BY score LIMIT 20;
```

## Core moves
- Pick the text search configuration per language; use `english` for stemming English and
  `simple` plus normalization for Arabic (see db-arabic-search-collation).
- `websearch_to_tsquery` accepts Google style input (quotes, `-word`, `or`) safely.
- Weight title over body with `setweight` A, B, C, D.
- Use a generated column so the index stays in sync without triggers.
- Trigram indexes also speed up `ILIKE '%term%'`.
- Show snippets with `ts_headline`, but only on the final page of results (it is costly).
- MySQL ignores words shorter than `innodb_ft_min_token_size` (default 3) and stopwords; adjust
  and rebuild the index if needed.

## Pitfalls
- `LIKE '%term%'` without trigram indexes scans every row.
- Ranking all matches then limiting is slow for very common words; add filters or a cap.
- FTS5 external content tables need triggers to stay in sync with the source table.
- Mixing languages in one `tsvector` with one stemmer hurts both; split by language column.

## Done when
- [ ] Search uses an index (GIN, FULLTEXT or FTS5) confirmed with EXPLAIN.
- [ ] Ranking puts title matches first on a test set of real queries.
- [ ] Typos and partial words are handled by trigrams or prefix queries.
- [ ] Arabic and English queries are both tested.
