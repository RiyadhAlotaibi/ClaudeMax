---
id: sec-owasp-access-control
title: OWASP A01: Broken Access Control
category: security
tags: [owasp, authorization, idor, rbac]
summary: Enforce deny-by-default authorization on every route and object so users cannot read or change records that are not theirs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OWASP A01: Broken Access Control

**Use when:** An API exposes objects by id, has admin routes, multi-tenant data or role checks done in the frontend only.

## Quick start
```ts
// Express: ownership check on every object fetch (blocks IDOR)
app.get('/api/orders/:id', requireAuth, async (req, res) => {
  const order = await db.order.findFirst({ where: { id: req.params.id, userId: req.user.id } });
  if (!order) return res.status(404).end(); // 404, not 403, to avoid leaking existence
  res.json(order);
});
const requireRole = (...roles: string[]) => (req, res, next) =>
  roles.includes(req.user?.role) ? next() : res.status(403).end();
app.delete('/api/users/:id', requireAuth, requireRole('admin'), deleteUser);
```

## Core moves
- Deny by default: a router-level `requireAuth` middleware, then explicit opt-out list for public routes.
- Scope every query by owner or tenant (`where userId = ?` or `tenantId = ?`), never fetch by id alone.
- Centralize policy in one module (`can(user, 'order:refund', order)`) instead of scattered `if` checks.
- Hide nothing in the UI and assume every hidden button's endpoint gets called directly with curl.
- Use unguessable ids (UUIDv4/ULID) as defence in depth, not as the control itself.
- Block mass assignment: pick allowed fields (`const { name, phone } = req.body`) so `role` or `isAdmin` cannot be set.
- Write tests per role: user A fetching user B's order must get 404; a normal user calling admin routes must get 403.
- Log authorization failures with user id and route; repeated 403/404 bursts signal enumeration.

## Pitfalls
- Checking role in the React app only; the API must enforce it again.
- Trusting `userId` from the request body or query instead of the session.
- Forgetting list endpoints and exports: `/api/orders?userId=5` leaks as badly as `/orders/5`.
- Path traversal in file routes: resolve and confirm the path stays under the base directory.

## Done when
- [ ] Every non-public route passes through auth and a policy check.
- [ ] Cross-user tests (A reads B) fail with 404 for all object routes.
- [ ] No handler copies `req.body` directly into a model update.
- [ ] Authorization failures are logged and alertable.
