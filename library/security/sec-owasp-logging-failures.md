---
id: sec-owasp-logging-failures
title: OWASP A09: Logging and Monitoring Failures
category: security
tags: [owasp, logging, alerting, audit-trail]
summary: Log security events in structured form, keep secrets out of logs, and alert on login abuse and access-control failures.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OWASP A09: Logging and Monitoring Failures

**Use when:** An app lacks an audit trail, or incidents would go unnoticed because auth failures, admin actions and errors are not logged or alerted.

## Quick start
```js
// pino structured security events with redaction
import pino from 'pino';
const log = pino({ redact: ['req.headers.authorization', 'req.headers.cookie', '*.password', '*.token'] });
log.warn({ event: 'auth.login_failed', userId, ip: req.ip, ua: req.get('user-agent') }, 'login failed');
log.info({ event: 'admin.user_role_changed', actor: req.user.id, target: id, from, to }, 'role change');
```

## Core moves
- Log these events at minimum: login success/failure, MFA changes, password reset, role/permission change, access denied, input validation failures, admin actions, payment events.
- Use structured JSON with fixed fields: `ts`, `event`, `actor`, `target`, `ip`, `ua`, `request_id`, `outcome`.
- Never log passwords, tokens, full card numbers, session ids or national ids; use logger redaction.
- Ship logs off the host (Loki, Elastic, CloudWatch, Sentinel) so an attacker cannot erase them locally.
- Alert on patterns: more than 20 login failures per account in 10 min, any admin role grant, 403 spikes, new admin login country.
- Retain security logs 90 days hot and 1 year cold (or what PDPL/PCI requires: PCI asks for 1 year, 3 months immediately available).
- Synchronize clocks with NTP; correlating events needs consistent timestamps.
- Write detections as Sigma rules so they port across SIEMs (sec-sigma-rules).

## Pitfalls
- Logging user input raw enables log injection; JSON encoding fixes CRLF forging.
- Alerts nobody reads; route to an on-call channel and test them monthly.
- Logs only in `console.log` inside containers that get deleted with the pod.
- Debug-level logs in production leaking PII.

## Done when
- [ ] Each listed security event produces one structured log line.
- [ ] A grep of a day's logs finds no passwords, tokens or full card numbers.
- [ ] Logs are centralized and retained per policy.
- [ ] At least three alerts exist and were test-fired.
