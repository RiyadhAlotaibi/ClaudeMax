---
id: ops-zero-downtime-releases
title: Zero downtime releases, rolling, blue green and canary
category: devops
tags: [zero-downtime, blue-green, canary, rolling-update, graceful-shutdown, migrations]
summary: Ship without dropped requests using graceful shutdown, rolling updates, blue green switches, canary traffic and safe migrations.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Zero downtime releases, rolling, blue green and canary

**Use when:** deploys cause errors, 502s or a maintenance page, or a risky change should reach a few users first.

## Quick start
Graceful shutdown (Node):
```js
const server = app.listen(process.env.PORT);
process.on("SIGTERM", () => {
  server.close(async () => { await db.end(); process.exit(0); });
  setTimeout(() => process.exit(1), 25_000).unref();
});
```
Blue green on one VPS with Nginx:
```nginx
upstream app { server 127.0.0.1:3001; }   # blue = 3001, green = 3002
```
```bash
# start green on 3002, wait for health, then switch (ask first)
curl -fsS http://127.0.0.1:3002/health
sed -i 's/127.0.0.1:3001/127.0.0.1:3002/' /etc/nginx/conf.d/upstream.conf
nginx -t && systemctl reload nginx
```
Canary with weighted upstream:
```nginx
upstream app { server 127.0.0.1:3001 weight=9; server 127.0.0.1:3002 weight=1; }
```

## Core moves
- Rolling: replace instances one at a time; readiness checks keep traffic off a pod until it is ready.
- Blue green: run the new version beside the old, switch traffic at once, keep the old one warm for instant rollback.
- Canary: send 1 to 10 percent of traffic to the new version, compare error rate and p95 for 15 to 30 minutes, then promote.
- Platform switches: Kubernetes `maxUnavailable: 0`, Cloud Run `--to-tags canary=10`, Azure slots swap, Vercel and Netlify atomic deploys.
- Database changes use expand and contract: add new column, deploy code that writes both, backfill, switch reads, drop old column in a later release.
- Decide promote or abort with numbers written down in advance (for example error rate below 1 percent).
- Keep sessions in Redis or signed cookies so users are not logged out on switch.

## Pitfalls
- Renaming or dropping a column in the same release as the code change breaks the old version still running.
- No graceful shutdown: in-flight requests are cut on every deploy.
- Health check that passes before caches or connections are warm leads to slow first requests.
- Canary without metrics split by version is just a slower rollout.

## Done when
- [ ] Deploying under load (`npx autocannon -d 60 URL`) shows zero 5xx.
- [ ] The app handles SIGTERM and drains connections.
- [ ] Migrations follow expand and contract.
- [ ] Promote and abort criteria are written in the runbook.
