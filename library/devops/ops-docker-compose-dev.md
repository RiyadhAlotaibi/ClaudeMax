---
id: ops-docker-compose-dev
title: Docker Compose for local development
category: devops
tags: [docker-compose, local-dev, postgres, redis, hot-reload]
summary: Run an app plus Postgres, Redis and mail catcher locally with one compose file, hot reload and health-gated startup.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Docker Compose for local development

**Use when:** a project needs its database, cache or side services running locally with one command, the same on every machine.

## Quick start
```yaml
# compose.yaml
services:
  app:
    build: { context: ., target: deps }
    command: npm run dev
    ports: ["3000:3000"]
    env_file: .env
    volumes:
      - .:/app
      - /app/node_modules
    depends_on:
      db: { condition: service_healthy }
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: app
      POSTGRES_DB: app
    ports: ["5432:5432"]
    volumes: [pgdata:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s
      retries: 10
  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]
  mail:
    image: axllent/mailpit
    ports: ["8025:8025", "1025:1025"]
volumes:
  pgdata:
```
```bash
docker compose up -d --build      # (ask first)
docker compose logs -f app
docker compose exec db psql -U app
docker compose down               # keeps data; add -v only to wipe volumes (ask first)
```

## Core moves
- Name the file `compose.yaml` (modern default) and drop the obsolete `version:` key.
- Mount source as a bind volume and `node_modules` as an anonymous volume so host and container deps do not clash.
- Gate startup with `depends_on: condition: service_healthy`, not sleeps.
- Use `profiles: [tools]` for optional services (pgAdmin, mailpit) and start them with `--profile tools`.
- Keep dev passwords only in compose and `.env.example`; real secrets never go in this file.
- Use `compose.override.yaml` for personal tweaks and add it to `.gitignore`.
- On Windows, keep the project inside WSL2 (`\\wsl$\...`) for 5x to 10x faster file watching.

## Pitfalls
- Port 5432 already used by a local Postgres: map `"5433:5432"` instead.
- Hot reload does not fire on Windows bind mounts: set `CHOKIDAR_USEPOLLING=true` or `WATCHPACK_POLLING=true`.
- `docker compose down -v` deletes the database volume. Confirm before running it.
- Inside the network, services reach each other by service name (`db:5432`), not `localhost`.

## Done when
- [ ] A fresh clone runs with `cp .env.example .env && docker compose up`.
- [ ] The app waits for a healthy database instead of crashing on start.
- [ ] Code edits reload without rebuilding the image.
- [ ] README lists every service URL and port.
