---
id: db-schema-design
title: Schema design and normalization
category: databases
tags: [schema, normalization, data-modeling, constraints, keys, erd]
summary: Design relational schemas that stay correct, with normal forms, keys, constraints, naming rules and deliberate denormalization.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Schema design and normalization

**Use when:** starting a new database, adding a feature that needs new tables, or reviewing a
schema that keeps producing duplicate or inconsistent data.

## Quick start
1. List the nouns (customer, product, order) and the questions the app must answer.
2. Draw entities and relationships (1:1, 1:N, N:M) before writing DDL.
3. Normalize to third normal form, then denormalize only where a measured query needs it.
4. Encode every business rule the database can enforce as a constraint.

## Snippet: store core (Postgres)
```sql
CREATE TABLE customer (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text NOT NULL UNIQUE,
  full_name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE product (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sku text NOT NULL UNIQUE,
  price_halalas integer NOT NULL CHECK (price_halalas >= 0)
);
CREATE TABLE orders (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id bigint NOT NULL REFERENCES customer (id),
  status text NOT NULL CHECK (status IN ('pending','paid','shipped','cancelled')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE order_line (
  order_id bigint NOT NULL REFERENCES orders (id) ON DELETE CASCADE,
  product_id bigint NOT NULL REFERENCES product (id),
  qty integer NOT NULL CHECK (qty > 0),
  unit_price_halalas integer NOT NULL,      -- price at purchase time, on purpose
  PRIMARY KEY (order_id, product_id)
);
CREATE INDEX ON orders (customer_id, created_at DESC);
CREATE INDEX ON order_line (product_id);
```

## Core moves
- 1NF: one value per column, no `tags = 'a,b,c'`; use a child table or an array type on purpose.
- 2NF and 3NF: every non key column depends on the whole key and nothing but the key; a
  customer's city does not belong on the order row.
- Surrogate key (`bigint` identity or UUIDv7) as primary key, plus `UNIQUE` on natural keys
  (email, SKU, national id hash).
- Money as integer minor units (halalas) or `numeric(12,2)`, never float.
- Snapshot values that must not change later (price at purchase, shipping address) on purpose.
- N:M always through a junction table with a composite primary key.
- Naming: `snake_case`, singular or plural chosen once, `<table>_id` for foreign keys.
- Small fixed sets: `CHECK (status IN (...))` or a lookup table when values need labels or
  translations (Arabic and English names).

## Pitfalls
- No foreign keys "for speed" leads to orphans; keep them and index the referencing column.
- Entity attribute value tables (`key`, `value` columns) for everything make queries painful;
  use JSONB for truly sparse attributes only.
- Nullable everything hides missing data; default to `NOT NULL`.
- Storing derived totals without a rule to keep them in sync; compute, or update in the same
  transaction with a test.

## Done when
- [ ] ER diagram and the list of queries exist and match the tables.
- [ ] Every table has a primary key, needed unique keys and foreign keys with indexes.
- [ ] Business rules are enforced with `NOT NULL`, `CHECK` and `UNIQUE` constraints.
- [ ] Any denormalized column has a documented reason and sync rule.
