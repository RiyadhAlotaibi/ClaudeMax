---
id: api-cron-schedulers
title: Cron and schedulers
category: backend
tags: [cron, scheduler, systemd-timer, kubernetes-cronjob, locks]
summary: Run scheduled tasks exactly once across many servers with cron syntax, distributed locks, Riyadh time zones and missed-run alerts.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cron and schedulers

**Use when:** you need nightly reports, subscription renewals, cleanup of expired tokens, or syncing every 15 minutes.

## Quick start: Cron syntax cheat sheet
```text
*/15 * * * *    every 15 minutes
0 2 * * *       02:00 daily
0 9 * * 0-4     09:00 Sunday to Thursday (Saudi work week)
0 0 1 * *       midnight on the 1st of each month
```

## Pick a runner
```yaml
# Kubernetes CronJob
apiVersion: batch/v1
kind: CronJob
metadata: { name: nightly-invoices }
spec:
  schedule: "0 2 * * *"
  timeZone: "Asia/Riyadh"
  concurrencyPolicy: Forbid
  startingDeadlineSeconds: 600
  jobTemplate:
    spec:
      backoffLimit: 2
      template:
        spec:
          restartPolicy: Never
          containers: [{ name: job, image: shop/api:1.4.2, args: ["node", "dist/jobs/invoices.js"] }]
```
```ini
# systemd timer on a VM: /etc/systemd/system/invoices.timer (ask first)
[Timer]
OnCalendar=*-*-* 02:00:00 Asia/Riyadh
Persistent=true
[Install]
WantedBy=timers.target
```

## Distributed lock when every instance runs the scheduler
```ts
import cron from 'node-cron';
cron.schedule('0 2 * * *', async () => {
  const ok = await redis.set('lock:nightly-invoices', process.pid, 'EX', 3600, 'NX');
  if (!ok) return; // another instance has it
  try { await runInvoices(); await heartbeat('nightly-invoices'); }
  finally { await redis.del('lock:nightly-invoices'); }
}, { timezone: 'Asia/Riyadh' });
```

## Core moves
- One scheduler, many workers: the cron only enqueues a job (BullMQ, Celery beat, Sidekiq-cron); workers do the work.
- Always set a time zone explicitly; servers run in UTC. Saudi Arabia is UTC+3 with no DST.
- Prevent overlap: `concurrencyPolicy: Forbid`, a Redis `SET NX EX` lock, or Postgres `pg_try_advisory_lock(42)`.
- Make jobs resumable and idempotent; process in batches with a checkpoint (`WHERE id > last_id LIMIT 1000`).
- Dead man's switch: ping Healthchecks.io or Cronitor at the end; alert if the ping is missing.
- Log start, end, duration and row counts for every run.

## Pitfalls
- Running `node-cron` in an API with 4 replicas runs the job 4 times. Use a lock or a single scheduler.
- Jobs at 00:00 collide with backups and everyone else's jobs. Pick odd minutes (02:17).
- Silent failures: cron swallows exit codes unless you alert on them.

## Done when
- [ ] Each job runs once per schedule even with several instances.
- [ ] Time zone is explicit and verified in logs.
- [ ] Missing runs trigger an alert within one interval.
- [ ] Re-running a job manually does not duplicate side effects.
