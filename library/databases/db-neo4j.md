---
id: db-neo4j
title: Neo4j
category: databases
tags: [neo4j, graph, cypher, recommendations, relationships, apoc]
summary: Model and query connected data in Neo4j with Cypher, uniqueness constraints, MERGE patterns, PROFILE and batched imports.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Neo4j

**Use when:** the questions are about relationships many hops deep: recommendations, fraud rings,
org charts, access graphs, knowledge graphs for RAG, or route and dependency analysis.

## Quick start
```bash
# local instance (ask first)
docker run -d --name neo4j -p 7474:7474 -p 7687:7687 \
  -e NEO4J_AUTH=neo4j/devpassword neo4j:5
# browser UI at http://localhost:7474
```
```cypher
CREATE CONSTRAINT customer_id IF NOT EXISTS FOR (c:Customer) REQUIRE c.id IS UNIQUE;
CREATE CONSTRAINT product_sku IF NOT EXISTS FOR (p:Product) REQUIRE p.sku IS UNIQUE;

MERGE (c:Customer {id: $customerId})
MERGE (p:Product {sku: $sku})
MERGE (c)-[b:BOUGHT]->(p) ON CREATE SET b.at = datetime();

// people who bought this also bought
MATCH (:Product {sku: $sku})<-[:BOUGHT]-(:Customer)-[:BOUGHT]->(rec:Product)
WHERE rec.sku <> $sku
RETURN rec.sku, count(*) AS score ORDER BY score DESC LIMIT 10;
```

## Core moves
- Nodes are things, relationships are verbs with a direction and properties
  (`(:Customer)-[:BOUGHT {at}]->(:Product)`).
- Create a uniqueness constraint for every key you `MERGE` on; it also creates the index that
  makes `MERGE` fast.
- `MERGE` on the smallest unique pattern, then `SET` the rest; merging a whole path creates
  duplicates when part of it already exists.
- Always pass `$parameters`; never build Cypher with string concatenation.
- Use `PROFILE` to see db hits per operator, and fix any `AllNodesScan` or `CartesianProduct`.
- Bound variable length paths: `-[:KNOWS*1..3]->`, never an open `*`.
- Bulk import with `LOAD CSV WITH HEADERS FROM 'file:///x.csv' AS row
  CALL (row) { MERGE ... } IN TRANSACTIONS OF 1000 ROWS;` (older 5.x releases write
  `CALL { WITH row MERGE ... }`).
- APOC and Graph Data Science add procedures for refactoring, PageRank and community detection.

## Pitfalls
- Supernodes (a country node with millions of edges) make traversals crawl; add intermediate
  nodes or filter by relationship type and direction early.
- Storing big documents as node properties; keep large text in another store and link by id.
- Using a graph for tabular reporting that SQL handles better.
- Default credentials or Bolt port 7687 exposed publicly; set strong auth and private networking.

## Done when
- [ ] Every merged label has a uniqueness constraint.
- [ ] Hot queries were checked with `PROFILE` and have no unbounded paths.
- [ ] Imports run in batched transactions and are idempotent with `MERGE`.
- [ ] Backups (`neo4j-admin database dump` or online backup) are scheduled.
