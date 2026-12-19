---
id: api-errors-problem-json
title: Error handling and problem+json
category: backend
tags: [errors, rfc9457, problem-details, validation, http]
summary: Return consistent RFC 9457 problem+json errors with typed domain exceptions, field validation details and no leaked stack traces.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Error handling and problem+json

**Use when:** clients get a mix of HTML error pages, `{error: "..."}` and stack traces, and you want one predictable error shape.

## Quick start: The shape (RFC 9457)
```http
HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://api.example.sa/problems/validation",
  "title": "Your request has invalid fields",
  "status": 422,
  "detail": "2 fields failed validation",
  "instance": "/v1/orders",
  "request_id": "6c1e7f2a",
  "errors": [
    { "pointer": "/items/0/quantity", "code": "too_small", "message": "Must be at least 1" },
    { "pointer": "/phone", "code": "invalid_format", "message": "رقم الجوال غير صحيح" }
  ]
}
```

## Express implementation
```ts
export class AppError extends Error {
  constructor(public status: number, public type: string, public title: string, public extra: Record<string, unknown> = {}) { super(title); }
}
export const notFound = (what: string) => new AppError(404, 'not-found', `${what} not found`);
export const conflict = (detail: string) => new AppError(409, 'conflict', 'Conflict', { detail });

app.use((err, req, res, _next) => {
  if (err instanceof z.ZodError) {
    err = new AppError(422, 'validation', 'Your request has invalid fields', {
      errors: err.issues.map((i) => ({ pointer: '/' + i.path.join('/'), code: i.code, message: i.message })) });
  }
  const known = err instanceof AppError;
  if (!known) req.log.error({ err }, 'unhandled');        // full stack only in logs
  const status = known ? err.status : 500;
  res.status(status).type('application/problem+json').json({
    type: `https://api.example.sa/problems/${known ? err.type : 'internal'}`,
    title: known ? err.title : 'Something went wrong',
    status, instance: req.originalUrl, request_id: req.id, ...(known ? err.extra : {}),
  });
});
```

## Core moves
- Domain code throws typed errors (`InsufficientStock`, `PaymentDeclined`); one handler maps them to HTTP.
- `type` URIs are stable identifiers clients can switch on; `title` is human, may be localized via `Accept-Language`.
- Validation errors list every bad field with a JSON Pointer, not only the first.
- 500 responses never include stack traces, SQL or internal hostnames; include `request_id` so support can find the log.
- Frameworks with built-in support: ASP.NET `AddProblemDetails()`, Spring `ProblemDetail`, FastAPI exception handlers, Laravel render callbacks.
- Async errors: in Express 4 wrap handlers or use Express 5, which forwards rejected promises.
- Catch at boundaries only; do not wrap every function in try/catch.

## Pitfalls
- Swallowing errors (`catch {}`) hides real failures. Log or rethrow.
- Returning 500 for client mistakes (bad JSON) inflates alerts. Map parse errors to 400.
- Leaking whether an email exists via different error messages on auth endpoints.

## Done when
- [ ] Every non-2xx response has `Content-Type: application/problem+json`.
- [ ] A thrown unknown error returns a generic 500 and logs the stack with request id.
- [ ] Validation returns all field errors with pointers.
- [ ] Error `type` values are documented in the OpenAPI spec.
