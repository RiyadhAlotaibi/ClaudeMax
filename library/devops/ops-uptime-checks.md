---
id: ops-uptime-checks
title: Uptime checks and status pages
category: devops
tags: [uptime, monitoring, uptime-kuma, health-check, ssl-expiry, status-page]
summary: Detect downtime in under a minute with external HTTP checks, health endpoints, SSL expiry alerts and a public status page.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Uptime checks and status pages

**Use when:** a site or API is live and you want to know it is down before a customer tells you.

## Quick start
Health endpoint (Express):
```js
app.get("/health", async (_req, res) => {
  try {
    await db.query("select 1");
    res.json({ status: "ok", version: process.env.GIT_SHA, uptime: process.uptime() });
  } catch {
    res.status(503).json({ status: "degraded" });
  }
});
```
Self-hosted monitor:
```bash
docker run -d --restart=always -p 127.0.0.1:3002:3001 \
  -v uptime-kuma:/app/data --name uptime-kuma louislam/uptime-kuma:1     # (ask first)
```
Quick manual check:
```bash
curl -fsS -o /dev/null -w "%{http_code} %{time_total}s\n" https://example.com/health
```

## Core moves
- Monitor from outside your own network: UptimeRobot, Better Stack, Uptime Kuma on a different server, or Cloudflare health checks.
- Check every 60 seconds; alert after 2 to 3 consecutive failures to avoid noise.
- Monitor the real user path: home page, login page, `/health`, and checkout if it is a store.
- Add a keyword check (page contains "Add to cart") so a blank 200 page is still caught.
- Enable SSL expiry alerts at 14 days and domain expiry alerts at 30 days.
- Heartbeat (push) monitors for cron jobs: the job pings a URL on success; silence means failure.
- Publish a status page (Uptime Kuma, Better Stack, Instatus) and link it in the footer.

## Pitfalls
- Health endpoint that always returns 200 even when the database is down. Check real dependencies, with a short timeout.
- Alerts going to one person's email only; add a second channel (Telegram, Slack, SMS).
- Monitoring from the same server as the app: when the server dies, so does the monitor.
- Health endpoints that leak versions of every dependency; keep output minimal.

## Done when
- [ ] External checks run every minute on the key URLs.
- [ ] A real alert reached a phone in a test.
- [ ] SSL and domain expiry alerts are on.
- [ ] Cron jobs have heartbeat monitors.
