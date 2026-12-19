---
id: api-jobs-bullmq
title: Background jobs with BullMQ
category: backend
tags: [bullmq, redis, queues, workers, nodejs]
summary: Run reliable Node.js background jobs on Redis with BullMQ: retries with backoff, concurrency, scheduled and repeatable jobs, and a dashboard.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Background jobs with BullMQ

**Use when:** a Node API must send emails, process images, call slow third parties or fan out work without blocking the request.

## Quick start
```bash
npm i bullmq ioredis   # (ask first)
```
```ts
// queue.ts
import { Queue, Worker, QueueEvents } from 'bullmq';
import IORedis from 'ioredis';
export const connection = new IORedis(process.env.REDIS_URL!, { maxRetriesPerRequest: null });

export const emailQueue = new Queue('email', {
  connection,
  defaultJobOptions: { attempts: 5, backoff: { type: 'exponential', delay: 10_000 },
    removeOnComplete: { age: 86_400, count: 1000 }, removeOnFail: { age: 7 * 86_400 } },
});

// producer (inside a request)
await emailQueue.add('order-confirmation', { orderId }, { jobId: `confirm:${orderId}` }); // jobId dedupes

// worker.ts (separate process)
new Worker('email', async (job) => {
  if (job.name === 'order-confirmation') {
    const order = await db.order.findUnique({ where: { id: job.data.orderId } });
    await mailer.sendOrderConfirmation(order);
  }
}, { connection, concurrency: 10, limiter: { max: 50, duration: 1000 } });
```

## Scheduling
```ts
await emailQueue.add('abandoned-cart', { cartId }, { delay: 60 * 60_000 });          // in 1 hour
await emailQueue.upsertJobScheduler('daily-report', { pattern: '0 6 * * *', tz: 'Asia/Riyadh' },
  { name: 'daily-report', data: {} });
```

## Core moves
- Run workers as separate processes or containers so a CPU-heavy job never stalls the API.
- Pass ids in job data, not whole objects; reload fresh state inside the job.
- Make handlers idempotent: jobs can run twice after a crash or stall.
- Use `jobId` for dedupe, `limiter` for third-party rate limits, `FlowProducer` for parent/child pipelines.
- Graceful shutdown: on SIGTERM call `await worker.close()` so active jobs finish.
- Dashboard: Bull Board (`@bull-board/express`) behind admin auth.
- Redis must use `maxmemory-policy noeviction`, otherwise jobs silently disappear.

## Pitfalls
- Enqueuing inside a DB transaction that later rolls back sends emails for orders that do not exist. Enqueue after commit or use an outbox table.
- `maxRetriesPerRequest` not null makes workers crash on Redis blips.
- Unbounded completed jobs fill Redis memory. Always set `removeOnComplete`.

## Done when
- [ ] Killing a worker mid-job leads to a retry, not a lost job.
- [ ] Failed jobs are visible in the dashboard with stack traces.
- [ ] Redis memory stays flat over a day of load.
- [ ] Repeatable jobs run at the right Riyadh time.
