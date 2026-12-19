---
id: ops-logging-stack
title: Centralized logging stack
category: devops
tags: [logging, loki, grafana, structured-logs, json, retention]
summary: Ship structured JSON logs from apps and servers to Loki or a hosted service, search them fast and keep retention under control.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Centralized logging stack

**Use when:** logs are scattered across servers and containers, or debugging means SSH plus grep on several machines.

## Quick start
Structured logs in Node with pino:
```js
import pino from "pino";
export const log = pino({ level: process.env.LOG_LEVEL ?? "info", redact: ["req.headers.authorization", "password"] });
log.info({ orderId, userId, ms: 182 }, "order created");
```
Loki plus Grafana Alloy (collector) with Docker:
```yaml
services:
  loki:
    image: grafana/loki:3.2.0
    ports: ["127.0.0.1:3100:3100"]
  alloy:
    image: grafana/alloy:v1.4.2
    volumes:
      - ./config.alloy:/etc/alloy/config.alloy
      - /var/run/docker.sock:/var/run/docker.sock:ro
    command: run /etc/alloy/config.alloy
```
Query in Grafana with LogQL:
```
{service="api"} | json | level="error" | line_format "{{.msg}} order={{.orderId}}"
```

## Core moves
- Log JSON, one event per line, with `level`, `time`, `service`, `msg`, and a `requestId`.
- Generate a request id at the edge and pass it through every service and log line.
- Levels: `error` for things a human must fix, `warn` for recoverable issues, `info` for business events, `debug` off in production.
- Redact secrets, tokens, passwords and full card numbers at the logger, not later.
- Retention: 7 to 30 days for app logs, longer only for audit logs required by policy.
- Hosted options when you do not want to run it: Better Stack, Grafana Cloud free tier, Axiom, Datadog.
- On single servers, at least cap journald (`SystemMaxUse=500M`) and Docker logs (`max-size: 10m`, `max-file: 3`).

## Pitfalls
- Logging full request bodies stores personal data you must then protect and delete.
- Loki labels with high cardinality (user id) slow everything; keep labels to service, env, level.
- `console.log` strings without structure cannot be filtered; switch to a structured logger.
- Docker default json-file driver with no size limit fills the disk.

## Done when
- [ ] Every service emits JSON logs with a request id.
- [ ] Logs from all servers are searchable in one place.
- [ ] Secrets are redacted (search for "Bearer" returns nothing).
- [ ] Retention and disk limits are set.
