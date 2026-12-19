---
id: db-qdrant
title: Qdrant
category: databases
tags: [qdrant, vector-database, rag, payload-filters, quantization, hybrid-search]
summary: Run Qdrant for vector search with payload indexes, filtered queries, quantization, named and sparse vectors, and snapshots.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Qdrant

**Use when:** a RAG or recommendation system needs a dedicated vector database with fast filtered
search, hybrid dense and sparse retrieval, and millions to billions of vectors.

## Quick start
```bash
# REST on 6333, gRPC on 6334 (ask first)
docker run -d --name qdrant -p 6333:6333 -p 6334:6334 \
  -e QDRANT__SERVICE__API_KEY="$QDRANT_API_KEY" -v qdrant_data:/qdrant/storage qdrant/qdrant
```
```python
from qdrant_client import QdrantClient, models
qc = QdrantClient(url="http://localhost:6333", api_key=QDRANT_API_KEY)
qc.create_collection("docs", vectors_config=models.VectorParams(size=1024, distance=models.Distance.COSINE),
    quantization_config=models.ScalarQuantization(
        scalar=models.ScalarQuantizationConfig(type=models.ScalarType.INT8, always_ram=True)))
qc.create_payload_index("docs", field_name="lang", field_schema="keyword")
qc.upsert("docs", points=[models.PointStruct(id=1, vector=vec, payload={"lang": "ar", "doc_id": 7})])
hits = qc.query_points("docs", query=qvec, limit=5,
    query_filter=models.Filter(must=[models.FieldCondition(key="lang", match=models.MatchValue(value="ar"))])).points
```

## Core moves
- Create a payload index for every field used in filters; Qdrant then plans filtered HNSW
  search instead of scanning.
- Scalar int8 quantization cuts memory about 4x with small recall loss; keep originals on disk
  and rescore for accuracy.
- HNSW knobs: `m` (default 16) and `ef_construct` (default 100) at build time, `hnsw_ef` per
  query for recall.
- Named vectors let one point hold several embeddings (title, body, image).
- Hybrid search: add sparse vectors (BM25 or SPLADE) and fuse with dense results through the
  Query API prefetch and `fusion: rrf`.
- Upsert in batches of a few hundred points; use `wait=True` only when the caller needs it.
- Point ids must be unsigned integers or UUIDs; map your string ids to UUIDs.
- Back up with snapshots (`POST /collections/docs/snapshots`) copied to object storage.

## Pitfalls
- No API key and port 6333 exposed: anyone can read or delete collections. Set the key and
  keep it on a private network with TLS.
- Changing embedding model or dimension needs a new collection; use collection aliases to switch.
- Filtering on a field without a payload index is slow at scale.
- Very many tiny collections (one per user) waste resources; use one collection with a
  `tenant_id` payload index (`is_tenant: true`).

## Done when
- [ ] Collection config (size, distance, quantization) matches the embedding model.
- [ ] Every filter field has a payload index.
- [ ] Recall at k was measured on real queries with and without quantization.
- [ ] API key, TLS and scheduled snapshots are in place.
