---
id: qa-integration-testcontainers
title: Integration Tests with Testcontainers
category: quality
tags: [integration-tests, testcontainers, docker, databases]
summary: Run integration tests against real Postgres, Redis or Kafka in throwaway Docker containers with Testcontainers, locally and in CI.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Integration Tests with Testcontainers

**Use when:** Tests need a real database, cache or broker because mocks or in-memory fakes miss real behaviour (SQL dialect, transactions, constraints).

## Quick start
```ts
// Node + Vitest
import { PostgreSqlContainer, StartedPostgreSqlContainer } from '@testcontainers/postgresql';
let pg: StartedPostgreSqlContainer;
beforeAll(async () => {
  pg = await new PostgreSqlContainer('postgres:17-alpine').start();
  process.env.DATABASE_URL = pg.getConnectionUri();
  await runMigrations();
}, 60_000);
afterAll(async () => { await pg.stop(); });
it('enforces unique order numbers', async () => {
  await createOrder({ number: 'RS-1001' });
  await expect(createOrder({ number: 'RS-1001' })).rejects.toThrow(/unique/);
});
```

## Core moves
- Available for Java, .NET (`Testcontainers.PostgreSql`), Python (`testcontainers[postgres]`), Go, Node and Rust.
- Use the same major version and image as production (`postgres:17-alpine`, `redis:7`).
- Start once per suite and isolate tests by transaction rollback or truncating tables in `beforeEach`.
- Run real migrations in setup so tests catch migration bugs too.
- Wait strategies: modules wait for readiness; for custom images use `Wait.forLogMessage` or health checks.
- Enable reuse locally for speed (`TESTCONTAINERS_REUSE_ENABLE=true` and `.withReuse()`), never in CI.
- CI: GitHub Actions ubuntu runners have Docker; on Windows dev machines use Docker Desktop or Rancher Desktop.

## Pitfalls
- Hardcoded ports; always read mapped ports from the container (`getMappedPort`, `getConnectionUri`).
- Starting a container per test makes suites minutes long.
- `:latest` images make results drift over time.
- Leaving containers running after crashes; Ryuk (the reaper) cleans them, do not disable it.

## Done when
- [ ] Integration tests run against the production database engine version.
- [ ] Migrations run as part of test setup.
- [ ] Tests are isolated and can run in any order.
- [ ] CI runs the integration suite on every PR.
