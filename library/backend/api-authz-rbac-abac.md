---
id: api-authz-rbac-abac
title: Authorization with RBAC and ABAC
category: backend
tags: [authorization, rbac, abac, policies, casl, permissions]
summary: Model who can do what with roles for coarse access and attribute policies for ownership and tenant rules, enforced in one place.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Authorization with RBAC and ABAC

**Use when:** different users (owner, staff, customer, admin) need different abilities, or rules depend on data ("staff can refund orders in their own branch under 1000 SAR").

## Quick start: RBAC schema
```sql
CREATE TABLE roles (id text PRIMARY KEY);                        -- 'owner','manager','staff','viewer'
CREATE TABLE role_permissions (role_id text REFERENCES roles, permission text, PRIMARY KEY (role_id, permission));
CREATE TABLE memberships (user_id uuid, tenant_id uuid, role_id text REFERENCES roles, PRIMARY KEY (user_id, tenant_id));
INSERT INTO role_permissions VALUES ('staff','order:read'),('staff','order:refund'),('manager','order:*');
```

## ABAC with CASL
```bash
npm i @casl/ability   # (ask first)
```
```ts
import { AbilityBuilder, createMongoAbility } from '@casl/ability';
export function defineAbility(u: { id: string; role: string; tenantId: string; branchId: string }) {
  const { can, cannot, build } = new AbilityBuilder(createMongoAbility);
  if (u.role === 'owner') can('manage', 'all', { tenantId: u.tenantId });
  if (u.role === 'staff') {
    can('read', 'Order', { tenantId: u.tenantId });
    can('refund', 'Order', { tenantId: u.tenantId, branchId: u.branchId, total: { $lt: 100000 } }); // halalas
  }
  if (u.role === 'customer') can('read', 'Order', { customerId: u.id });
  cannot('delete', 'AuditLog');
  return build();
}
// in a handler
const order = await db.order.findUnique({ where: { id } });
if (!req.ability.can('refund', subject('Order', order))) throw forbidden();
```

## Core moves
- Deny by default; every route declares the permission it needs (`@Requires('order:refund')` or middleware).
- Roles bundle permissions; code checks permissions, never role names, so roles can change without deploys.
- ABAC for data rules: ownership, tenant, branch, amount limits, time windows.
- Filter queries, not only single reads: convert the ability to a WHERE clause (`accessibleBy` in CASL, or Postgres Row Level Security).
- Return 404 instead of 403 for resources in another tenant to avoid leaking existence.
- For large systems use a policy engine: OpenFGA (relationships, Google Zanzibar style), Cedar or OPA.
- Log every authorization denial with user, action and resource id.

## Pitfalls
- Checking only in the frontend. The API must enforce everything.
- IDOR: `/orders/:id` loads any id. Always scope by tenant and owner.
- `if (user.isAdmin)` scattered across 200 files. Centralize in one `can()` function.

## Done when
- [ ] Tests cover each role against each sensitive action, including cross-tenant attempts.
- [ ] List endpoints never return rows the user cannot read.
- [ ] New permissions are added in one file or table.
- [ ] Denials are logged and alertable.
