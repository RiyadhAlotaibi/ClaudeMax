---
id: db-meilisearch
title: Meilisearch
category: databases
tags: [meilisearch, instant-search, typo-tolerance, facets, ecommerce-search]
summary: Add typo tolerant instant search to sites and stores with Meilisearch, scoped API keys, filterable attributes and ranking rules.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Meilisearch

**Use when:** a store, docs site or app needs search as you type with typo tolerance, facets and
good Arabic and English results, and a full Elasticsearch cluster is more than you want to run.

## Quick start
```bash
# (ask first) keep the master key in a secret store, not in shell history
docker run -d --name meili -p 7700:7700 -e MEILI_MASTER_KEY="$MEILI_MASTER_KEY" \
  -e MEILI_ENV=production -v meili_data:/meili_data getmeili/meilisearch:v1.12
```
```bash
curl -X POST "http://localhost:7700/indexes/products/documents?primaryKey=id" \
  -H "Authorization: Bearer $MEILI_MASTER_KEY" -H "Content-Type: application/json" \
  --data-binary @products.json
curl -X PATCH "http://localhost:7700/indexes/products/settings" \
  -H "Authorization: Bearer $MEILI_MASTER_KEY" -H "Content-Type: application/json" \
  --data '{"searchableAttributes":["name_ar","name_en","brand"],
           "filterableAttributes":["category","in_stock","price"],
           "sortableAttributes":["price","created_at"]}'
```

## Core moves
- Order `searchableAttributes` by importance; earlier attributes rank higher.
- Declare every field you filter or facet on in `filterableAttributes`, and every sort field in
  `sortableAttributes`, before querying with them.
- Never ship the master key to a browser. Create a search only key, or a tenant token scoped
  with a filter such as `store_id = 42`.
- Writes are async tasks: each call returns a `taskUid`; check `GET /tasks/<uid>` for
  `succeeded` before assuming data is live.
- Send documents in batches (for example 10,000 per request) rather than one by one.
- Tune `rankingRules` (words, typo, proximity, attribute, sort, exactness) and add business
  ranking such as `popularity:desc`.
- Add synonyms for Arabic and English pairs: `{"جوال": ["موبايل", "phone"]}`.
- Frontend: InstantSearch with `@meilisearch/instant-meilisearch`.

## Pitfalls
- Filtering on an attribute not in `filterableAttributes` returns an error; settings changes
  also trigger a reindex, so set them before the bulk import.
- Without `MEILI_ENV=production` the server starts with no or a weak master key; production
  mode refuses to start unless the key is at least 16 bytes.
- It is a search index, not a database; keep the source of truth elsewhere and resync.
- Very large indexes need disk and RAM headroom for memory mapped storage; monitor both.

## Done when
- [ ] Searchable, filterable and sortable attributes are set before data loads.
- [ ] Frontend uses a search only key or tenant token, never the master key.
- [ ] Sync job from the database to the index runs and failed tasks are alerted.
- [ ] Arabic queries with and without hamza or typos return the expected products.
