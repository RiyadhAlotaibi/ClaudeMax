---
id: db-mongodb
title: MongoDB
category: databases
tags: [mongodb, document, mongosh, aggregation, atlas, indexes]
summary: Model, index and query MongoDB documents with mongosh, the ESR index rule, schema validation and aggregation pipelines.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# MongoDB

**Use when:** data is naturally document shaped (catalogs, content, events, user profiles) or
an existing MongoDB or Atlas deployment needs modelling or performance work.

## Quick start
```bash
# single node replica set, so transactions work locally (ask first)
docker run -d --name mongo -p 27017:27017 mongo:8 --replSet rs0
docker exec -it mongo mongosh --eval "rs.initiate()"
mongosh "mongodb://localhost:27017/shop?replicaSet=rs0"
```
```js
db.createCollection("orders", { validator: { $jsonSchema: {
  bsonType: "object", required: ["customerId", "status", "total", "createdAt"],
  properties: { status: { enum: ["pending", "paid", "shipped"] }, total: { bsonType: "decimal" } }
}}});
db.orders.createIndex({ customerId: 1, status: 1, createdAt: -1 });
```

## Core moves
- Model for the reads: embed what is read together and bounded (order lines inside an order);
  reference what grows without limit or is shared (customer, product).
- Compound index order follows ESR: Equality fields, then Sort fields, then Range fields.
- Check every hot query with `.explain("executionStats")`: `totalDocsExamined` should be close
  to `nReturned`, and the winning plan should be `IXSCAN`, not `COLLSCAN`.
- Use `$jsonSchema` validation so bad writes fail at the database.
- Aggregation: put `$match` and `$project` first, `$lookup` late, and add `allowDiskUse` for
  big `$group` stages.
- Writes that matter use `writeConcern: { w: "majority" }`.
- TTL index for expiring data: `db.sessions.createIndex({ createdAt: 1 }, { expireAfterSeconds: 86400 })`.
- Money as `Decimal128`, never double.

## Pitfalls
- Unbounded arrays (comments, logs inside one document) hit the 16 MB document limit and slow
  every update. Move them to their own collection.
- Transactions need a replica set or sharded cluster; a plain standalone `mongod` rejects them.
- Leaning on `$lookup` everywhere means the data is relational; reconsider the model or use
  Postgres.
- Regex search with a leading wildcard cannot use an index; use Atlas Search or a search engine.
- Exposing port 27017 without auth: always enable `--auth` and bind to a private address.

## Done when
- [ ] Each collection has a validator and the indexes its queries need.
- [ ] Hot queries show `IXSCAN` and examined docs near returned docs.
- [ ] No document can grow without bound.
- [ ] Auth is on, the app user has `readWrite` on its database only.
- [ ] Backups (`mongodump` or Atlas snapshots) exist and a restore was tested.
