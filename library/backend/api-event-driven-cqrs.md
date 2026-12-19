---
id: api-event-driven-cqrs
title: Event-driven systems and CQRS with Kafka and NATS
category: backend
tags: [kafka, nats, jetstream, events, outbox, cqrs]
summary: Publish domain events reliably with the outbox pattern, consume them idempotently on Kafka or NATS JetStream, and build CQRS read models.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Event-driven systems and CQRS with Kafka and NATS

**Use when:** several services or modules must react to the same business facts (order paid, stock changed) without calling each other synchronously, or reads need a different shape than writes.

## Quick start: Transactional outbox (never lose an event)
```sql
CREATE TABLE outbox (
  id uuid PRIMARY KEY, aggregate_id text NOT NULL, type text NOT NULL,
  payload jsonb NOT NULL, created_at timestamptz DEFAULT now(), published_at timestamptz
);
-- in the SAME transaction as the business change:
INSERT INTO outbox (id, aggregate_id, type, payload) VALUES (gen_random_uuid(), 'ord_9f2', 'order.paid', '{"total":12500}');
```
```ts
// relay: poll and publish (or use Debezium CDC for Kafka)
const rows = await db.query(`SELECT * FROM outbox WHERE published_at IS NULL ORDER BY created_at LIMIT 100 FOR UPDATE SKIP LOCKED`);
for (const e of rows) {
  await producer.send({ topic: 'orders', messages: [{ key: e.aggregate_id, value: JSON.stringify(e), headers: { type: e.type } }] });
  await db.query('UPDATE outbox SET published_at = now() WHERE id = $1', [e.id]);
}
```

## Kafka consumer (kafkajs)
```ts
const consumer = kafka.consumer({ groupId: 'notifications' });
await consumer.subscribe({ topic: 'orders' });
await consumer.run({ eachMessage: async ({ message }) => {
  const e = JSON.parse(message.value!.toString());
  if (!(await db.inbox.insertIfAbsent(e.id))) return;   // idempotent consumer
  if (e.type === 'order.paid') await sendReceipt(e.aggregate_id);
} });
```

## NATS JetStream
```bash
nats stream add ORDERS --subjects "orders.>" --storage file --retention limits --max-age 7d --dupe-window 2m
nats consumer add ORDERS notifications --filter "orders.paid" --ack explicit --deliver all --max-deliver 10   # stream and consumer creation change the server (ask first)
nats pub orders.paid '{"id":"evt_1","orderId":"ord_9f2"}' -H Nats-Msg-Id:evt_1   # dedupe by msg id
```

## CQRS read model
```ts
// projector keeps a denormalized table for the dashboard; writes stay in the normalized model
on('order.paid', (e) => db.query(`INSERT INTO store_daily_sales (store_id, day, total) VALUES ($1, $2, $3)
  ON CONFLICT (store_id, day) DO UPDATE SET total = store_daily_sales.total + EXCLUDED.total`, [e.storeId, e.day, e.total]));
```

## Core moves
- Events are past-tense facts with an id, type, version, timestamp and the aggregate id as the partition key (keeps per-order ordering).
- At-least-once delivery is the norm; every consumer dedupes with an inbox table or idempotent writes.
- Version event schemas (`order.paid.v2`) and keep them backward compatible; use a schema registry for Kafka.
- Dead letter topic after N retries with an alert and a replay tool.
- CQRS: commands validate and write; queries read from projections that can be rebuilt by replaying events.
- Choose NATS JetStream for simplicity and low ops; Kafka for very high throughput, long retention and stream processing.

## Pitfalls
- Publishing to Kafka and writing to the DB separately (dual write) loses events on crash. Use the outbox.
- Events that carry only ids force every consumer to call back the source; include the needed facts.
- Read models are eventually consistent; show "processing" states in the UI instead of stale totals.

## Done when
- [ ] Killing the service between DB commit and publish still delivers the event.
- [ ] Replaying a topic twice leaves projections identical.
- [ ] Consumer lag and DLQ size are on a dashboard with alerts.
- [ ] Event schemas are documented and versioned.
