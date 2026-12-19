---
id: auto-n8n-workflows
title: Self-hosted n8n workflows
category: automation
tags: [n8n, workflow-automation, webhooks, docker, self-hosted, integrations, cron]
summary: Run self-hosted n8n in Docker and build webhook or scheduled workflows with HTTP nodes, stored credentials, error workflows and backups.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Self-hosted n8n workflows

**Use when:** several apps or APIs must be glued together (form to sheet to Slack, nightly sync, webhook fan-out) and the user wants a visual, self-hosted tool instead of Zapier or custom code.

## Quick start
```yaml
# docker-compose.yml  (pin a real version tag instead of latest)
services:
  n8n:
    image: docker.n8n.io/n8nio/n8n:1.x.x
    restart: unless-stopped
    ports: ["127.0.0.1:5678:5678"]
    environment:
      - N8N_ENCRYPTION_KEY=${N8N_ENCRYPTION_KEY}   # openssl rand -hex 32, keep it safe
      - WEBHOOK_URL=https://n8n.example.com/
      - GENERIC_TIMEZONE=Asia/Riyadh
      - TZ=Asia/Riyadh
      - DB_TYPE=postgresdb
      - DB_POSTGRESDB_HOST=db
      - DB_POSTGRESDB_PASSWORD=${PG_PASSWORD}
      - EXECUTIONS_DATA_PRUNE=true
      - EXECUTIONS_DATA_MAX_AGE=336
      - N8N_BLOCK_ENV_ACCESS_IN_NODE=true
      - NODES_EXCLUDE=["n8n-nodes-base.executeCommand"]
    volumes: [n8n_data:/home/node/.n8n]
    depends_on: [db]
  db:
    image: postgres:16
    restart: unless-stopped
    environment: [POSTGRES_USER=n8n, POSTGRES_DB=n8n, POSTGRES_PASSWORD=${PG_PASSWORD}]
    volumes: [pg_data:/var/lib/postgresql/data]
volumes: { n8n_data: {}, pg_data: {} }
```
```bash
docker compose up -d        # (ask first) then open http://localhost:5678 and create the owner account
```

## Core moves
- Triggers: **Webhook** node (test URL `/webhook-test/...` works only while listening; production `/webhook/...` only when the workflow is active) and **Schedule Trigger** with a cron like `0 7 * * 0-4` for Sunday to Thursday mornings.
- Call any API with **HTTP Request**; use the built-in app nodes (Google Sheets, Slack, Postgres) when they exist since they handle pagination and auth.
- Credentials live in the Credentials page, encrypted with `N8N_ENCRYPTION_KEY`; reference them from nodes, never paste tokens into node parameters or Code nodes.
- Protect public webhooks with **Header Auth** credentials or by checking an HMAC signature in an **IF** node.
- Build one **Error Trigger** workflow that posts the failed workflow name, node and execution URL to Slack or email, and select it under each workflow's Settings, Error workflow.
- Set **Retry On Fail** (3 tries, 5000 ms) on flaky HTTP nodes and **Continue On Fail** only where a partial result is acceptable.
- Backups: `docker compose exec -u node n8n n8n export:workflow --all --separate --output=/home/node/.n8n/backups/wf` and `export:credentials --all --output=...` (stays encrypted), plus a Postgres dump; commit workflow JSON to git.
- Example flow: Webhook (POST order) -> Set (pick `name`, `phone`, `total`) -> IF `total > 1000` -> Slack message to #sales, else -> Google Sheets append row -> Respond to Webhook `{ "ok": true }`.

## Pitfalls
- Losing `N8N_ENCRYPTION_KEY` makes every stored credential unreadable; back it up outside the server.
- Exposing port 5678 directly; bind to 127.0.0.1 and put Caddy or Nginx with HTTPS in front.
- Wrong `WEBHOOK_URL` behind a proxy gives webhook URLs with `localhost`, so outside callers fail.
- SQLite plus unlimited execution history fills the disk; use Postgres and pruning.
- `n8n export:credentials --decrypted` writes plain secrets; avoid it or delete the file immediately.

## Done when
- [ ] n8n runs behind HTTPS with an owner account and no open 5678 port.
- [ ] The workflow is active and a real request to the production webhook succeeds.
- [ ] A forced failure triggers the error workflow notification.
- [ ] Workflows, credentials export, Postgres dump and encryption key are backed up.
