---
id: db-security-least-privilege
title: Database security and least privilege
category: databases
tags: [security, least-privilege, roles, tls, sql-injection, hardening]
summary: Harden databases with separate least privilege roles, private networking, TLS, strong auth, parameterized queries and auditing.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Database security and least privilege

**Use when:** preparing a database for launch, reviewing access after an incident, or setting up
roles for a new app, analyst or integration.

## Quick start: Postgres roles (ask first before applying)
```sql
-- owner role runs migrations; nobody logs in as it day to day
CREATE ROLE shop_owner NOLOGIN;
CREATE SCHEMA app AUTHORIZATION shop_owner;
REVOKE ALL ON DATABASE shop FROM PUBLIC;
REVOKE CREATE ON SCHEMA public FROM PUBLIC;        -- already the default from Postgres 15

CREATE ROLE app_rw NOLOGIN;
GRANT CONNECT ON DATABASE shop TO app_rw;
GRANT USAGE ON SCHEMA app TO app_rw;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA app TO app_rw;
GRANT USAGE ON ALL SEQUENCES IN SCHEMA app TO app_rw;
ALTER DEFAULT PRIVILEGES FOR ROLE shop_owner IN SCHEMA app
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app_rw;

CREATE ROLE analyst_ro NOLOGIN;
GRANT CONNECT ON DATABASE shop TO analyst_ro;
GRANT USAGE ON SCHEMA app TO analyst_ro;
GRANT SELECT ON ALL TABLES IN SCHEMA app TO analyst_ro;

CREATE ROLE shop_api LOGIN PASSWORD '***' IN ROLE app_rw CONNECTION LIMIT 50;
```
```
# pg_hba.conf: TLS only, strong auth, private subnet only
hostssl  shop  shop_api    10.0.1.0/24  scram-sha-256
hostssl  shop  analyst_ro  10.0.9.0/24  scram-sha-256
```

## Core moves
- Separate roles: migration owner, app read write, read only analysts, replication, backups.
  The app never uses `postgres`, `root` or `sa`.
- Network: no public IP on the database; private subnet, security groups allowing only app
  hosts, and a bastion or VPN for humans.
- TLS everywhere; clients use `sslmode=verify-full` (Postgres) or `ssl-mode=VERIFY_IDENTITY` (MySQL).
- Passwords hashed with `scram-sha-256` (Postgres) or `caching_sha2_password` (MySQL); secrets
  live in a vault or the platform's secret manager and are rotated.
- Parameterized queries or ORM bindings for every input; never concatenate user input into SQL.
- Encrypt at rest (disk or managed service) and encrypt or tokenize the most sensitive columns
  (national id, IBAN) at the app layer.
- Audit: `pgaudit` for DDL and role changes, MySQL audit log, SQL Server Audit; ship logs off host.
- Same principle elsewhere: MongoDB `--auth` with per database users, Redis ACL users,
  Elasticsearch security on with API keys.

## Pitfalls
- Granting `ALL PRIVILEGES` or superuser to the app "temporarily".
- Forgetting default privileges, so new tables are invisible to the app role or the analyst role.
- Database dumps and test copies with real PII on laptops; anonymize before sharing.
- Admin panels (pgAdmin, phpMyAdmin, Adminer) exposed on the internet.

## Done when
- [ ] Role matrix (who can do what) is documented and matches the grants.
- [ ] Database ports are unreachable from the internet (verified from outside).
- [ ] All connections use TLS with verified certificates.
- [ ] Static analysis or review confirms no string built SQL with user input.
- [ ] Audit logs for privilege changes are collected and reviewed.
