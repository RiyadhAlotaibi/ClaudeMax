---
id: db-soft-delete-audit
title: Soft delete and audit tables
category: databases
tags: [soft-delete, audit-log, triggers, temporal-tables, compliance, history]
summary: Implement soft delete with partial unique indexes and a trigger based audit trail that records who changed what and when.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Soft delete and audit tables

**Use when:** users need an undo or trash bin, support needs to see who changed an order, or
compliance asks for a change history of sensitive records.

## Quick start: soft delete (Postgres)
```sql
ALTER TABLE product ADD COLUMN deleted_at timestamptz;
-- SKU stays unique among live rows only, so a deleted SKU can be reused
ALTER TABLE product DROP CONSTRAINT product_sku_key;          -- (ask first)
CREATE UNIQUE INDEX product_sku_live ON product (sku) WHERE deleted_at IS NULL;
CREATE VIEW product_live AS SELECT * FROM product WHERE deleted_at IS NULL;
```

## Snippet: generic audit trigger
```sql
CREATE TABLE audit_log (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  table_name text NOT NULL,
  row_pk text NOT NULL,
  action text NOT NULL,                       -- INSERT, UPDATE, DELETE
  old_row jsonb, new_row jsonb,
  changed_by text DEFAULT current_setting('app.user_id', true),
  changed_at timestamptz NOT NULL DEFAULT now()
);
CREATE OR REPLACE FUNCTION audit_row() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO audit_log (table_name, row_pk, action, old_row, new_row)
  VALUES (TG_TABLE_NAME,
          COALESCE((to_jsonb(NEW) ->> 'id'), (to_jsonb(OLD) ->> 'id')),
          TG_OP,
          CASE WHEN TG_OP <> 'INSERT' THEN to_jsonb(OLD) END,
          CASE WHEN TG_OP <> 'DELETE' THEN to_jsonb(NEW) END);
  RETURN NULL;
END $$;
CREATE TRIGGER product_audit AFTER INSERT OR UPDATE OR DELETE ON product
  FOR EACH ROW EXECUTE FUNCTION audit_row();
CREATE INDEX ON audit_log (table_name, row_pk, changed_at DESC);
```

## Core moves
- Set the acting user per transaction: `SELECT set_config('app.user_id', '42', true);` so the
  trigger records who did it, even through a pooler.
- Hide soft deleted rows centrally: a view, ORM global filters (EF Core `HasQueryFilter`, Prisma
  extensions), or RLS, not a `WHERE` repeated in fifty places.
- Built in history: SQL Server temporal tables (`SYSTEM_VERSIONING = ON`) and MariaDB
  `WITH SYSTEM VERSIONING` keep full row history with `FOR SYSTEM_TIME AS OF` queries.
- Statement level auditing for compliance (who ran which query): the `pgaudit` extension.
- Partition `audit_log` by month and set a retention period agreed with legal.
- Alternative to soft delete: move rows to an `*_archive` table in the same transaction, which
  keeps hot tables lean.

## Pitfalls
- Foreign keys and `ON DELETE CASCADE` do not fire on soft delete; cascade the flag yourself or
  block deleting parents with live children.
- Right to erasure (PDPL in Saudi Arabia, GDPR in Europe) needs real deletion or anonymization,
  including inside audit rows.
- Audit tables written by the app instead of triggers miss changes from scripts and admins.
- Audit logs holding passwords or card data; exclude or mask sensitive columns.

## Done when
- [ ] Unique constraints are partial on live rows.
- [ ] Soft deleted rows are filtered in one central place with tests.
- [ ] Audit rows record user, time, action and before and after values.
- [ ] Retention and erasure rules for audit data are documented and automated.
