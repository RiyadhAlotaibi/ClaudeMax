---
id: db-dynamodb
title: Amazon DynamoDB
category: databases
tags: [dynamodb, aws, single-table, gsi, serverless, nosql]
summary: Model DynamoDB tables from access patterns with PK and SK design, GSIs, conditional writes, TTL and DynamoDB Local.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Amazon DynamoDB

**Use when:** a serverless or AWS heavy app needs predictable single digit millisecond key value
access at any scale, and the access patterns can be listed up front.

## Quick start
```bash
# local emulator (ask first)
docker run -d --name ddb -p 8000:8000 amazon/dynamodb-local
aws dynamodb create-table --endpoint-url http://localhost:8000 \
  --table-name App \
  --attribute-definitions AttributeName=PK,AttributeType=S AttributeName=SK,AttributeType=S \
  --key-schema AttributeName=PK,KeyType=HASH AttributeName=SK,KeyType=RANGE \
  --billing-mode PAY_PER_REQUEST
```

## Recipe: single table layout
| Entity | PK | SK |
| --- | --- | --- |
| Customer | `CUST#42` | `PROFILE` |
| Order | `CUST#42` | `ORDER#2026-12-19#9001` |
| Order line | `ORDER#9001` | `LINE#001` |

"All orders of customer 42, newest first" is one `Query` on `PK = CUST#42` and
`begins_with(SK, "ORDER#")` with `ScanIndexForward=false`.

## Core moves
- Write the access pattern list first; every pattern must be a `GetItem` or `Query`, never a `Scan`.
- Add a GSI (`GSI1PK`, `GSI1SK`) for each extra pattern, such as orders by status.
- Prevent overwrites with `ConditionExpression: "attribute_not_exists(PK)"`.
- Optimistic locking: store `version` and update with `ConditionExpression: "version = :v"`.
- `TransactWriteItems` handles up to 100 items atomically at double the write cost.
- Expire items with a TTL attribute holding epoch seconds; deletion is background and can lag.
- Start with on-demand billing; switch to provisioned plus auto scaling once traffic is steady.
- Use DynamoDB Streams to feed search indexes, analytics or event handlers.

## Pitfalls
- Item size limit is 400 KB; store large blobs in S3 and keep a pointer.
- A `Query` page returns at most 1 MB; loop on `LastEvaluatedKey`.
- GSIs are eventually consistent only; do not read your own write through a GSI.
- Hot partition keys (a single `STATUS#pending`) throttle; shard the key with a suffix such as
  `STATUS#pending#7`.
- Filter expressions run after the read, so you still pay for every item read.

## Done when
- [ ] Access patterns are documented and each maps to a key or GSI query.
- [ ] No production code path calls `Scan`.
- [ ] Conditional writes guard creates and concurrent updates.
- [ ] Point in time recovery is enabled on the table (ask first).
- [ ] IAM policy for the app is limited to the table ARN and needed actions.
