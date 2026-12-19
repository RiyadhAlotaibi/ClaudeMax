---
id: db-pgvector
title: pgvector
category: databases
tags: [pgvector, postgres, embeddings, rag, hnsw, semantic-search]
summary: Store embeddings in Postgres with pgvector, build HNSW indexes with matching operators, filter safely and do hybrid search.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# pgvector

**Use when:** an app needs semantic search or RAG retrieval and already runs Postgres, so vectors
can live next to the rows they describe with normal SQL filters, joins and backups.

## Quick start
```sql
CREATE EXTENSION IF NOT EXISTS vector;
CREATE TABLE doc_chunk (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  doc_id bigint NOT NULL,
  lang text NOT NULL,
  content text NOT NULL,
  embedding vector(1024) NOT NULL
);
CREATE INDEX ON doc_chunk USING hnsw (embedding vector_cosine_ops)
  WITH (m = 16, ef_construction = 64);

SET hnsw.ef_search = 100;
SELECT id, content, 1 - (embedding <=> $1) AS similarity
FROM doc_chunk
ORDER BY embedding <=> $1
LIMIT 8;
```

## Core moves
- Operators: `<->` L2 distance, `<=>` cosine distance, `<#>` negative inner product. The index
  opclass must match the operator (`vector_cosine_ops` with `<=>`), or the index is ignored.
- HNSW is the default choice: better recall and speed than IVFFlat and no training step. Raise
  `hnsw.ef_search` (default 40) for recall, lower it for speed.
- IVFFlat builds faster and smaller; create it after loading data with `lists` around
  rows / 1000, and tune `ivfflat.probes`.
- `vector` indexes support up to 2,000 dimensions; `halfvec` halves storage and indexes up to
  4,000 dimensions with little recall loss.
- Build big indexes with more memory: `SET maintenance_work_mem = '2GB';` and parallel workers.
- Filtered search (`WHERE lang = 'ar'`) can return fewer rows than `LIMIT`; on pgvector 0.8+
  set `hnsw.iterative_scan = relaxed_order`, or add a partial index per common filter.
- Hybrid search: run a full text query and a vector query, then merge with reciprocal rank
  fusion (score = sum of 1 / (60 + rank)).
- Store the embedding model name and dimension with the data so re-embedding is traceable.

## Pitfalls
- Mixing embeddings from two models in one column gives meaningless distances; re-embed all.
- Normalize vectors if you use inner product; cosine handles it for you.
- Multilingual content needs a multilingual model (for example multilingual-e5 or bge-m3);
  English only models rank Arabic poorly.
- Exact search without an index is fine below about 100k rows; do not over-engineer.

## Done when
- [ ] Index opclass matches the query operator and `EXPLAIN` shows the HNSW index scan.
- [ ] Recall was measured against exact search on a sample of real queries.
- [ ] Filters return full result sets (iterative scan or partial indexes).
- [ ] Embedding model and dimension are recorded per row or per table.
