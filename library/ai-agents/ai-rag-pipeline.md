---
id: ai-rag-pipeline
title: RAG pipeline (chunk, embed, rerank)
category: ai-agents
tags: [rag, retrieval, chunking, embeddings, rerank, citations]
summary: Build retrieval-augmented generation that answers from your documents with citations: chunking, embeddings, hybrid search and rerank.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# RAG pipeline (chunk, embed, rerank)

**Use when:** answers must come from your own docs (store policies, product manuals, a government PDF) and stay current without fine-tuning.

## Quick start
```python
# 1 chunk
def chunk(text, size=800, overlap=120):
    out, i = [], 0
    while i < len(text):
        out.append(text[i:i+size]); i += size - overlap
    return out

# 2 embed + store (any embedding API or local model)
vecs = embed([c for c in chunks])            # list[list[float]]
index.upsert(ids, vecs, metadata=[{"src": f, "page": p} for f, p in meta])

# 3 retrieve wide, rerank narrow
hits = index.search(embed([q])[0], k=40)
top = rerank(q, hits)[:6]

# 4 answer with sources
ctx = "\n\n".join(f"<doc id='{h.id}' src='{h.src}'>{h.text}</doc>" for h in top)
prompt = f"{ctx}\n\nAnswer using only the docs above. Cite doc ids. If missing, say so.\n\nQ: {q}"
```

## Core moves
- Chunk by structure first (headings, articles, FAQ items), then by size: 300 to 800 tokens, 10 to 15 percent overlap.
- Prepend a short context line to each chunk ("Returns policy, section 2") before embedding; it lifts recall.
- Hybrid search: BM25 keywords plus vectors, merged with reciprocal rank fusion. Keywords catch SKUs and order numbers.
- Retrieve 20 to 50, rerank with a cross-encoder or rerank API, keep 4 to 8.
- For Arabic, normalize (alef forms, taa marbuta, tatweel) before BM25 and use a multilingual embedding model.
- Claude `document` blocks with `citations: {enabled: true}` give grounded quotes automatically.
- Re-index on document change; store a content hash per chunk.

## Pitfalls
- Fixed-size chunks that cut a table or a rule in half. Split on structure.
- Only vector search; misses exact codes like "RS-2201".
- Evaluating by vibes. Build 50 question-answer pairs and measure recall@k and answer accuracy.
- Stuffing 30 chunks "to be safe". Noise lowers accuracy and raises cost.

## Done when
- [ ] Recall@8 above 0.9 on your golden questions.
- [ ] Every answer cites sources; unanswerable questions say so.
- [ ] Arabic and English queries both retrieve correctly.
- [ ] Re-indexing runs automatically on content change.
