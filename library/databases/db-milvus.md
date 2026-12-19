---
id: db-milvus
title: Milvus
category: databases
tags: [milvus, zilliz, vector-database, ann-index, rag, pymilvus]
summary: Build large scale vector search on Milvus with explicit schemas, the right ANN index, partition keys and correct load steps.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Milvus

**Use when:** vector search must scale to hundreds of millions of vectors with distributed
storage, GPU or disk based indexes, or a managed Zilliz Cloud deployment.

## Quick start
```bash
pip install -U pymilvus      # includes Milvus Lite for local prototypes (ask first)
```
```python
from pymilvus import MilvusClient, DataType
client = MilvusClient("milvus_demo.db")          # Lite file; use "http://host:19530" for a server

schema = client.create_schema(auto_id=False, enable_dynamic_field=False)
schema.add_field("id", DataType.INT64, is_primary=True)
schema.add_field("tenant", DataType.VARCHAR, max_length=64, is_partition_key=True)
schema.add_field("text", DataType.VARCHAR, max_length=4096)
schema.add_field("vector", DataType.FLOAT_VECTOR, dim=1024)

index = client.prepare_index_params()
index.add_index(field_name="vector", index_type="HNSW", metric_type="COSINE",
                params={"M": 16, "efConstruction": 200})
client.create_collection("docs", schema=schema, index_params=index)

client.insert("docs", [{"id": 1, "tenant": "riyadhshop", "text": "سياسة الاسترجاع", "vector": vec}])
res = client.search("docs", data=[qvec], limit=5, filter='tenant == "riyadhshop"',
                    output_fields=["text"], search_params={"params": {"ef": 64}})
```

## Core moves
- Pick the index by scale: `HNSW` for in-memory speed, `IVF_FLAT` or `IVF_PQ` to save memory,
  `DISKANN` when vectors exceed RAM.
- The metric (`COSINE`, `L2`, `IP`) is fixed per index; it must match how the model was trained.
- A collection must be loaded into memory before search; `create_collection` with index params
  loads it, otherwise call `client.load_collection("docs")`.
- Use a partition key (such as `tenant`) for multi tenant data instead of thousands of
  collections or manual partitions.
- Insert in batches of 1,000 to 10,000 rows; flushing happens automatically, avoid manual
  `flush` after every insert.
- Choose consistency level per query: `Bounded` for speed, `Strong` when you must read the
  write you just made.
- Production: Milvus Standalone or Distributed via Helm or the Milvus Operator, with etcd and
  object storage; Attu gives a web GUI.

## Pitfalls
- Milvus Lite runs on Linux and macOS; on Windows use WSL or the Docker standalone setup.
- Dimension mismatch between model output and schema fails inserts; read `dim` from the model.
- Forgetting to load the collection after a restart or release gives "collection not loaded".
- Growing segments are searched brute force until sealed and indexed; expect slower queries
  right after large inserts.

## Done when
- [ ] Schema is explicit, with a partition key for tenant data.
- [ ] Index type and metric are documented with measured recall and latency.
- [ ] Collections load automatically on deploy.
- [ ] Backups use `milvus-backup` or Zilliz Cloud backups, and a restore was tested.
