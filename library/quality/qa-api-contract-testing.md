---
id: qa-api-contract-testing
title: API Contract Testing
category: quality
tags: [contract-testing, pact, openapi, schemathesis]
summary: Keep API providers and consumers in sync with OpenAPI schema validation, Schemathesis fuzzing and Pact consumer-driven contracts.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# API Contract Testing

**Use when:** A frontend, mobile app or other service depends on an API, and breaking changes keep slipping through.

## Quick start
```bash
# Validate the spec, then test the live API against it (your own staging service)
npx @redocly/cli lint openapi.yaml
pip install schemathesis   # (ask first)
schemathesis run openapi.yaml --url http://localhost:8000 --checks all
# Detect breaking changes between versions
npx oasdiff breaking openapi-main.yaml openapi.yaml --fail-on ERR
```

## Core moves
- Provider-driven: OpenAPI is the contract; validate responses in tests with `jest-openapi`, `openapi-core` (Python) or Spectral rules.
- Schemathesis generates requests from the spec and finds 500s, schema violations and crashes.
- oasdiff in CI blocks breaking changes (removed fields, new required params) without a version bump.
- Consumer-driven: Pact lets each consumer publish expectations; the provider verifies them in its CI (`can-i-deploy` gate).
- Generate typed clients from the spec (`openapi-typescript`, NSwag, openapi-generator) so consumers break at compile time.
- Version by adding, not changing: new optional fields are safe, renames and type changes are not.
- Contract tests do not replace integration tests; they check shape and compatibility, not business logic.

## Pitfalls
- Spec written by hand and drifting from code; generate it from code (FastAPI, NestJS, Swashbuckle) or test it continuously.
- Pact tests that assert on every field make providers unable to change anything; assert only what the consumer uses.
- Running Schemathesis against production; use local or staging environments you own.
- Nullable vs optional confusion breaks mobile clients; be explicit in the schema.

## Done when
- [ ] OpenAPI lints clean and matches live responses in tests.
- [ ] Breaking-change check runs on every PR.
- [ ] Schemathesis finds no 500s on staging.
- [ ] Consumers use generated types or verified pacts.
