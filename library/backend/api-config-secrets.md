---
id: api-config-secrets
title: Config and secrets
category: backend
tags: [config, secrets, env, vault, 12-factor, zod]
summary: Load typed, validated config from the environment, keep secrets in a manager not in git, and rotate keys without downtime.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Config and secrets

**Use when:** setting up a new service, moving between dev, staging and production, or after a key leaked.

## Quick start: Validate config at boot (Node + zod)
```ts
import { z } from 'zod';
const Env = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),
  JWT_PRIVATE_KEY: z.string().min(100),
  MOYASAR_SECRET_KEY: z.string().startsWith('sk_'),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
});
export const env = Env.parse(process.env); // crash on boot, not at 3 a.m. on first use
```
```python
# Python: pydantic-settings
from pydantic_settings import BaseSettings
class Settings(BaseSettings):
    database_url: str
    redis_url: str
    debug: bool = False
settings = Settings()  # reads env and .env, raises on missing values
```

## Keep secrets out of git
```bash
# .gitignore
.env
.env.*
!.env.example

npx gitleaks detect --source . --redact              # scan history for leaked keys
git config core.hooksPath .githooks                   # pre-commit runs gitleaks protect --staged (ask first)
```

## Secret managers
```bash
aws secretsmanager get-secret-value --secret-id prod/shop/api --query SecretString --output text
doppler run -- node dist/server.js                    # injects env vars at start
infisical run --env=prod -- node dist/server.js
kubectl create secret generic api-secrets --from-env-file=.env.prod   # (ask first)
```

## Core moves
- 12-factor: config in environment variables, same build artifact for every environment.
- Commit `.env.example` with every key and fake values; it is the documentation.
- Separate keys per environment; never reuse production keys in staging.
- Least privilege: each service gets only the secrets it needs (scoped IAM, restricted Stripe keys).
- Rotation: support two valid keys at once (old and new), deploy, then revoke the old one.
- Encrypt sensitive columns (tokens, TOTP secrets) with a key from the manager (envelope encryption with KMS).
- Never log `process.env` or config objects; mark secret fields and redact them in the logger.

## Pitfalls
- Secrets baked into Docker images (`ENV API_KEY=...` or `COPY .env`). Anyone who pulls the image has them.
- Frontend bundles: any `NEXT_PUBLIC_` or `VITE_` variable is public. Never put secrets there.
- A leaked key removed in a later commit is still in history. Rotate it first, then clean history.

## Done when
- [ ] Service refuses to start with missing or malformed config.
- [ ] `gitleaks detect` finds nothing.
- [ ] Production secrets live only in the secret manager.
- [ ] A documented rotation procedure has been tested once.
