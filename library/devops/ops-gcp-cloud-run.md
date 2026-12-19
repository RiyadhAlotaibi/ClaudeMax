---
id: ops-gcp-cloud-run
title: Google Cloud Run deploy
category: devops
tags: [gcp, cloud-run, containers, serverless, gcloud, artifact-registry]
summary: Run any container on Cloud Run with scale to zero, secrets from Secret Manager, custom domains and traffic splitting.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Google Cloud Run deploy

**Use when:** an API or SSR app is already a container (or can be) and should scale from zero with pay-per-request pricing.

## Quick start
```bash
gcloud auth login
gcloud config set project my-project
gcloud services enable run.googleapis.com artifactregistry.googleapis.com   # (ask first)
gcloud run deploy api \
  --source . \
  --region me-central1 \
  --allow-unauthenticated \
  --memory 512Mi --cpu 1 \
  --min-instances 0 --max-instances 10 \
  --set-secrets DATABASE_URL=db-url:latest                                  # (ask first)
gcloud run services logs read api --region me-central1 --limit 50
```

## Core moves
- `--source .` builds with Cloud Build from a Dockerfile or buildpacks; no local Docker needed.
- The container must listen on `$PORT` (default 8080).
- Scale to zero saves money; set `--min-instances 1` if cold starts (1 to 3 s) hurt users.
- Secrets: `gcloud secrets create db-url --data-file=-` (ask first), then `--set-secrets`.
- Run with a dedicated service account that has only the roles it needs: `--service-account api-sa@...`.
- Canary: deploy with `--no-traffic --tag canary`, then `gcloud run services update-traffic api --to-tags canary=10` (ask first).
- Rollback: `gcloud run services update-traffic api --to-revisions api-00012-abc=100` (ask first).
- Regions near Saudi Arabia: `me-central1` (Doha), `me-central2` (Dammam).

## Pitfalls
- Background work after the response is throttled unless `--no-cpu-throttling` is set.
- Local files are in memory and vanish; use Cloud Storage or a database.
- `--allow-unauthenticated` on an internal service exposes it publicly; use IAM auth instead.
- Concurrency default is 80 requests per instance; lower it for CPU-heavy work.

## Done when
- [ ] Service deploys and responds on its run.app URL.
- [ ] Secrets come from Secret Manager.
- [ ] A dedicated service account with minimal roles is attached.
- [ ] Rollback to a previous revision is documented.
