---
id: ai-vector-search
title: Vector search engines
category: ai-agents
tags: [vector-db, pgvector, qdrant, hnsw, embeddings, similarity]
summary: Pick and tune a vector store (pgvector, Qdrant, FAISS), index with HNSW, filter by metadata and keep latency low.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Vector search engines

**Use when:** you need semantic search, RAG retrieval, similar-product lookup or dedup over thousands to millions of embeddings.

## Quick start (pgvector)
```sql
CREATE EXTENSION IF NOT EXISTS vector;                      -- (ask first)
CREATE TABLE chunks (
  id bigserial PRIMARY KEY, store_id int, lang text,
  body text, embedding vector(1024)
);
CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops)
  WITH (m = 16, ef_construction = 64);                      -- (ask first)
SET hnsw.ef_search = 80;
SELECT id, body, 1 - (embedding <=> $1) AS score
FROM chunks WHERE store_id = 7 AND lang = 'ar'
ORDER BY embedding <=> $1 LIMIT 20;
```

## Core moves
- Under 1M vectors and already on Postgres: pgvector. Heavy filtering and scale: Qdrant or similar. Offline batch: FAISS.
- Cosine distance for normalized text embeddings; normalize vectors at insert.
- HNSW defaults that work: `m=16`, `ef_construction=64`, raise `ef_search` (40 to 200) until recall stops improving.
- Filter on metadata (store, language, date) in the same query, and index those columns.
- Store the embedding model name and dimension with each row; never mix models in one index.
- Measure recall against exact search on a 1,000-query sample before trusting the index.
- Quantize (int8 or binary) only after measuring the recall loss.

## Pitfalls
- Changing embedding models without re-embedding everything. Scores become meaningless.
- Post-filtering after `LIMIT 20` so filtered results return empty. Filter in the query.
- Huge `ef_search` in production causing p95 over 300 ms.
- No dedup: the same FAQ indexed five times dominates results.

## Done when
- [ ] p95 query latency under 100 ms at expected load.
- [ ] Recall@10 versus brute force above 0.95.
- [ ] Model name and dimension recorded per vector.
- [ ] Metadata filters tested with real tenants.
