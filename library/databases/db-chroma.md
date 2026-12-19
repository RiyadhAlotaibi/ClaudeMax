---
id: db-chroma
title: Chroma
category: databases
tags: [chroma, chromadb, vector-store, rag, prototype, embeddings]
summary: Prototype RAG quickly with Chroma, a persistent client, metadata filters, a multilingual embedding function and server mode.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Chroma

**Use when:** you want the fastest path to a working RAG prototype or a small production
retrieval store, in Python or JavaScript, with documents, metadata and embeddings in one place.

## Quick start
```bash
pip install chromadb sentence-transformers     # (ask first)
```
```python
import chromadb
from chromadb.utils import embedding_functions

ef = embedding_functions.SentenceTransformerEmbeddingFunction(
    model_name="intfloat/multilingual-e5-base")
client = chromadb.PersistentClient(path="./chroma")
col = client.get_or_create_collection(
    name="policies", embedding_function=ef, metadata={"hnsw:space": "cosine"})

col.upsert(
    ids=["return-ar-1", "return-en-1"],
    documents=["يمكن إرجاع المنتج خلال 14 يوماً", "Products can be returned within 14 days"],
    metadatas=[{"lang": "ar", "doc": "returns"}, {"lang": "en", "doc": "returns"}])

res = col.query(query_texts=["مدة الاسترجاع"], n_results=3, where={"lang": "ar"})
print(res["documents"][0], res["distances"][0])
```

## Core moves
- `PersistentClient(path=...)` writes to disk; `EphemeralClient()` is for tests only.
- Pick the distance space at creation (`cosine`, `l2`, `ip`); recent versions also accept a
  `configuration={"hnsw": {"space": "cosine"}}` argument. It cannot be changed later.
- The default embedding model (all-MiniLM-L6-v2) is English focused; use a multilingual model
  for Arabic content.
- Use `upsert` with stable ids (`<doc>-<chunk>`) so re-ingesting a document replaces its chunks.
- Filter on metadata with `where` (`{"$and": [{"lang": "ar"}, {"year": {"$gte": 2025}}]}`) and
  on text with `where_document={"$contains": "..."}`.
- Server mode for several processes: `chroma run --path ./chroma --port 8000`, then
  `chromadb.HttpClient(host="localhost", port=8000)`.
- Chunk documents at 300 to 800 tokens with overlap and store the source and page in metadata
  so answers can cite.

## Pitfalls
- Switching embedding functions on an existing collection mixes vector spaces; create a new
  collection and re-ingest.
- Two processes writing the same `PersistentClient` folder can corrupt state; use server mode.
- Metadata values must be scalars (str, int, float, bool); flatten lists into strings.
- Very large corpora or heavy multi tenant traffic outgrow a single node; move to pgvector,
  Qdrant or Milvus.

## Done when
- [ ] Embedding model and distance space are fixed and documented.
- [ ] Ingestion is idempotent through `upsert` with stable ids.
- [ ] Arabic and English test questions return the right chunks.
- [ ] Only one writer touches the data folder, or the server mode is used.
