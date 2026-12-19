---
id: api-structured-logging
title: Structured logging
category: backend
tags: [logging, pino, json-logs, observability, opentelemetry]
summary: Emit JSON logs with request ids, trace ids, levels and redaction using pino, structlog or Serilog, ready for Loki, Datadog or ELK.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Structured logging

**Use when:** you need to answer "what happened to order ord_9f2 at 14:03" in seconds instead of grepping text files.

## Quick start: Node with pino
```bash
npm i pino pino-http   # (ask first)
```
```ts
import pino from 'pino';
import pinoHttp from 'pino-http';
export const log = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  base: { service: 'shop-api', version: process.env.GIT_SHA },
  redact: { paths: ['req.headers.authorization', 'req.headers.cookie', '*.password', '*.token', '*.card.number'], censor: '[redacted]' },
  timestamp: pino.stdTimeFunctions.isoTime,
});
app.use(pinoHttp({ logger: log, genReqId: (req, res) => {
  const id = (req.headers['x-request-id'] as string) ?? crypto.randomUUID();
  res.setHeader('x-request-id', id); return id;
} }));

req.log.info({ orderId, amount: 12500, currency: 'SAR' }, 'order.paid');
```
```json
{"level":30,"time":"2026-12-19T11:03:12.481Z","service":"shop-api","reqId":"6c1e...","orderId":"ord_9f2","amount":12500,"currency":"SAR","msg":"order.paid"}
```

## Python with structlog
```python
import structlog
structlog.configure(processors=[structlog.contextvars.merge_contextvars,
    structlog.processors.add_log_level, structlog.processors.TimeStamper(fmt="iso"),
    structlog.processors.JSONRenderer()])
log = structlog.get_logger()
structlog.contextvars.bind_contextvars(request_id=rid, tenant_id=tid)
log.info("order.paid", order_id=order.id, amount=12500)
```

## Core moves
- One JSON object per line to stdout; let the platform ship it (Docker, Kubernetes, Fly, Railway).
- Every line carries `service`, `version`, `env`, `request_id`, and `trace_id` when OpenTelemetry is on.
- Message is a stable event name (`order.paid`), details go in fields; this makes queries and alerts easy.
- Levels: `error` needs a human, `warn` is unusual but handled, `info` is a business event, `debug` is off in production.
- Redact secrets and PII (passwords, tokens, card numbers, national ids) at the logger, not at every call site.
- Pretty print only in development: `node app.js | npx pino-pretty`.
- Sample noisy success logs (health checks) and never sample errors.

## Pitfalls
- `console.log(JSON.stringify(user))` dumps password hashes and emails into logs.
- String interpolation (`"order " + id + " paid"`) makes fields unsearchable.
- Logging inside hot loops costs real CPU; log aggregates instead.

## Done when
- [ ] Every request log has a request id that is returned to the client in `x-request-id`.
- [ ] Searching by `orderId` returns the full story across services.
- [ ] A test proves authorization headers and passwords are redacted.
- [ ] Error logs include stack traces and trigger alerts.
