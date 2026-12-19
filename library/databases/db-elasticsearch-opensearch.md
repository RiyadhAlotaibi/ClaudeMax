---
id: db-elasticsearch-opensearch
title: Elasticsearch and OpenSearch
category: databases
tags: [elasticsearch, opensearch, search, mappings, analyzers, logs]
summary: Index and query Elasticsearch or OpenSearch with explicit mappings, Arabic analyzers, bulk loads, aliases and sane shard sizes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Elasticsearch and OpenSearch

**Use when:** you need relevance ranked search, faceting, log analytics or large scale text search
beyond what the main database offers. OpenSearch forked from Elasticsearch 7.10.2; the core APIs
below work on both.

## Quick start
```json
PUT /products
{
  "settings": { "number_of_shards": 1, "number_of_replicas": 1 },
  "mappings": { "dynamic": "strict", "properties": {
    "sku":      { "type": "keyword" },
    "name_ar":  { "type": "text", "analyzer": "arabic" },
    "name_en":  { "type": "text", "analyzer": "english" },
    "price":    { "type": "scaled_float", "scaling_factor": 100 },
    "category": { "type": "keyword" },
    "created":  { "type": "date" }
  }}
}
```
```json
GET /products/_search
{ "query": { "bool": {
    "must":   [{ "multi_match": { "query": "عطر عود", "fields": ["name_ar^2", "name_en"] } }],
    "filter": [{ "term": { "category": "perfume" } }, { "range": { "price": { "lte": 500 } } }]
}}}
```

## Core moves
- Define mappings explicitly with `"dynamic": "strict"`; dynamic mapping guesses wrong and you
  cannot change a field type without reindexing.
- `text` for full text, `keyword` for exact match, sort and aggregations; use multi fields
  when you need both.
- Put non scoring conditions in `filter`; filters are cached and skip scoring.
- Load data with the `_bulk` API in batches of 5 to 15 MB, and set `refresh_interval: -1`
  during big imports, then restore it.
- Read through an alias (`products` pointing to `products_v3`), reindex into `products_v4`,
  then swap the alias atomically for zero downtime mapping changes.
- Size shards around 10 to 50 GB; too many small shards waste heap.
- Deep pagination uses `search_after` with a point in time, not `from` past 10,000.
- Manage log index lifecycle with ILM (Elasticsearch) or ISM (OpenSearch).

## Pitfalls
- Using the search cluster as the source of truth; keep the primary data in a database and
  rebuild the index from it.
- Port 9200 open to the internet has leaked countless datasets; keep security on, TLS on and
  the node on a private network.
- High cardinality `terms` aggregations on `text` fields fail or eat memory; aggregate on keyword.
- Version mismatch between client library and cluster breaks requests; pin matching versions.

## Done when
- [ ] Every index has an explicit mapping and is read through an alias.
- [ ] Arabic and English fields use the matching analyzer and relevance was spot checked.
- [ ] Bulk indexing and a full reindex job exist and are tested.
- [ ] Security, TLS and snapshots to object storage are configured.
