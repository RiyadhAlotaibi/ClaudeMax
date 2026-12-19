---
id: ops-helm-charts
title: Helm charts for repeatable releases
category: devops
tags: [helm, kubernetes, charts, values, templating, releases]
summary: Package a Kubernetes app as a Helm chart with per-environment values, linting, diffing and one-command rollback.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Helm charts for repeatable releases

**Use when:** the same app is deployed to several Kubernetes environments, or third-party software (ingress-nginx, cert-manager, Postgres) must be installed on a cluster.

## Quick start
```bash
helm create web                              # scaffold chart
helm lint ./web
helm template web ./web -f values.prod.yaml  # render locally, no cluster changes
helm upgrade --install web ./web \
  -n prod --create-namespace \
  -f values.prod.yaml --set image.tag=1.4.2 \
  --atomic --timeout 5m                      # (ask first)
helm history web -n prod
helm rollback web 3 -n prod                  # (ask first)
```
```yaml
# values.prod.yaml
replicaCount: 3
image: { repository: ghcr.io/acme/web, tag: "" }
resources: { requests: { cpu: 100m, memory: 128Mi }, limits: { memory: 256Mi } }
ingress:
  enabled: true
  className: nginx
  hosts: [{ host: app.example.com, paths: [{ path: /, pathType: Prefix }] }]
```

## Core moves
- Always deploy with `upgrade --install --atomic`: failed upgrades roll back automatically.
- One `values.yaml` with safe defaults, then thin `values.staging.yaml` and `values.prod.yaml` overrides.
- Pass the image tag from CI with `--set image.tag=$GITHUB_SHA`; never edit it by hand.
- Preview changes with the helm-diff plugin: `helm diff upgrade web ./web -f values.prod.yaml`.
- Bump `version` in `Chart.yaml` on chart changes and `appVersion` on app changes.
- Add a `values.schema.json` so typos in values fail at lint time.
- For third-party charts, pin versions: `helm install cert-manager jetstack/cert-manager --version v1.16.1` (ask first).

## Pitfalls
- Secrets in `values.yaml` end up in git and in the release history. Use helm-secrets with SOPS or External Secrets.
- `helm uninstall` deletes PVCs created by the chart in some setups. Check before running.
- Forgetting `--namespace` installs into `default`.
- Template whitespace bugs: use `{{-` and `nindent`, and check with `helm template`.

## Done when
- [ ] `helm lint` and `helm template` pass with each values file.
- [ ] CI deploys with `--atomic` and a pinned image tag.
- [ ] No secrets live in committed values files.
- [ ] `helm rollback` to the previous revision was tested.
