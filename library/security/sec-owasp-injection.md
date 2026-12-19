---
id: sec-owasp-injection
title: OWASP A03: Injection Fixes
category: security
tags: [owasp, sql-injection, command-injection, parameterized-queries]
summary: Remove SQL, NoSQL, OS command and LDAP injection by parameterizing every query and never building commands from strings.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OWASP A03: Injection Fixes

**Use when:** You see string concatenation or template strings flowing user input into SQL, shell commands, NoSQL filters, LDAP or ORM raw queries.

## Quick start
```js
// Bad: db.query(`SELECT * FROM users WHERE email = '${email}'`)
// Good (node-postgres): placeholders, values passed separately
const { rows } = await db.query('SELECT id, name FROM users WHERE email = $1', [email]);
```
```python
# Python DB-API: never f-strings in SQL
cur.execute("SELECT id FROM orders WHERE user_id = %s AND status = %s", (uid, status))
# Shell: pass an argument list, never shell=True with input
subprocess.run(["convert", src_path, "-resize", "800x", out_path], check=True)
```

## Core moves
- Grep for risk first: `rg -n "(query|execute|raw)\(.*(\+|\$\{|f\")" src/` and `rg -n "shell=True|exec\(|child_process" src/`.
- Use parameter binding everywhere: `$1` (pg), `?` (mysql2, sqlite), `%s` (psycopg), `@p` (SqlCommand.Parameters.AddWithValue).
- Identifiers (table, column, sort order) cannot be bound: map them through an allowlist, e.g. `{name:'name', date:'created_at'}[sort] ?? 'id'`.
- NoSQL: reject objects where strings are expected, e.g. `if (typeof req.body.email !== 'string') return 400` to block `{"$ne": null}`.
- In Node use `execFile`/`spawn` with an args array, never `exec` with user data; in Python avoid `os.system` and `shell=True`.
- ORM raw escape hatches (`sequelize.query`, `knex.raw`, `Model.objects.raw`, `FromSqlRaw`) need bound parameters too.
- Run the database account with least privilege: app user gets SELECT/INSERT/UPDATE on its schema, no DROP, no superuser.
- Validate input shape at the edge with a schema (zod, pydantic) so wrong types never reach the data layer.

## Pitfalls
- Escaping by hand (`replace("'", "''")`) misses encodings and second-order injection; bind parameters instead.
- LIKE patterns still need escaping of `%` and `_` inside the bound value if users should match literally.
- Stored data is not trusted: a value saved earlier and later concatenated into SQL is second-order injection.
- Error messages that echo SQL help attackers; log the detail server side and return a generic 500.

## Done when
- [ ] Grep finds no SQL, shell or NoSQL calls built from concatenated input.
- [ ] Every dynamic identifier goes through an allowlist map.
- [ ] Semgrep `p/sql-injection` and `p/command-injection` rulesets pass in CI.
- [ ] DB user has no DDL or superuser rights in production.
