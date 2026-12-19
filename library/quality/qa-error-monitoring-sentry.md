---
id: qa-error-monitoring-sentry
title: Error Monitoring with Sentry
category: quality
tags: [sentry, error-tracking, observability, source-maps]
summary: Capture and triage production errors with Sentry: SDK setup, source maps, releases, PII scrubbing, alerts and an error budget routine.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Error Monitoring with Sentry

**Use when:** An app is live or about to launch and you need to know about crashes and exceptions before users report them.

## Quick start
```ts
// Node / Next.js server
import * as Sentry from '@sentry/node';
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.APP_ENV,              // production, staging
  release: process.env.GIT_SHA,
  tracesSampleRate: 0.1,
  sendDefaultPii: false,
  beforeSend(event) { if (event.request?.cookies) delete event.request.cookies; return event; },
});
```
```bash
npx @sentry/wizard@latest -i nextjs     # (ask first) guided setup for Next.js
sentry-cli sourcemaps upload --release "$GIT_SHA" ./dist
```

## Core moves
- SDKs exist for JS, Python (`sentry_sdk.init`), .NET (`UseSentry`), Java, Go, React Native and Flutter.
- Set `release` to the git SHA and `environment` so you can see which deploy introduced an error.
- Upload source maps in CI and do not serve them publicly; minified stack traces are useless.
- Scrub PII: `sendDefaultPii: false`, server-side data scrubbing rules for fields like `password`, `national_id`, `card`.
- Alerts: new issue in production, regression of a resolved issue, and spike over a threshold; route to the on-call chat.
- Triage routine: daily look at new issues, assign owners, link to tickets, resolve in the next release so regressions reopen automatically.
- Add context: `Sentry.setUser({ id })` (no email), `setTag('tenant', ...)`, breadcrumbs for key steps like 'checkout started'.
- Use performance tracing at a low sample rate (0.05 to 0.2) to connect slow transactions with errors.

## Pitfalls
- Sending every handled 404 or validation error floods quota; filter expected errors in `beforeSend` or `ignoreErrors`.
- Same DSN for staging and production mixes signals; use environments and separate alert rules.
- Leaking tokens in breadcrumbs from URLs with query strings; strip them.
- Ignoring the issue list until quota runs out mid-month.

## Done when
- [ ] Errors from frontend and backend show readable stack traces with release and environment.
- [ ] PII scrubbing is verified on a test event.
- [ ] Alert rules notify the team for new and regressed issues.
- [ ] A weekly triage keeps unassigned issues near zero.
