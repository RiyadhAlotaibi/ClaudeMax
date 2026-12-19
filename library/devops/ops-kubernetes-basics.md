---
id: ops-kubernetes-basics
title: Kubernetes basics for one web app
category: devops
tags: [kubernetes, k8s, kubectl, deployment, service, ingress, probes]
summary: Deploy a web app to Kubernetes with a Deployment, Service, Ingress, probes, resource limits and safe rollouts.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Kubernetes basics for one web app

**Use when:** the team already has a cluster (EKS, GKE, AKS, k3s, kind) and an app must run there with health checks and rolling updates.

## Quick start
```yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: web, labels: { app: web } }
spec:
  replicas: 3
  selector: { matchLabels: { app: web } }
  strategy: { rollingUpdate: { maxUnavailable: 0, maxSurge: 1 } }
  template:
    metadata: { labels: { app: web } }
    spec:
      securityContext: { runAsNonRoot: true }
      containers:
        - name: web
          image: ghcr.io/acme/web:1.4.2
          ports: [{ containerPort: 3000 }]
          envFrom: [{ secretRef: { name: web-env } }]
          resources:
            requests: { cpu: 100m, memory: 128Mi }
            limits: { memory: 256Mi }
          readinessProbe: { httpGet: { path: /health, port: 3000 }, periodSeconds: 5 }
          livenessProbe: { httpGet: { path: /health, port: 3000 }, initialDelaySeconds: 15 }
---
apiVersion: v1
kind: Service
metadata: { name: web }
spec: { selector: { app: web }, ports: [{ port: 80, targetPort: 3000 }] }
```
```bash
kubectl apply -f k8s/                      # (ask first)
kubectl rollout status deploy/web
kubectl get pods -l app=web -o wide
kubectl logs -l app=web --tail=100
kubectl rollout undo deploy/web            # (ask first)
```

## Core moves
- Local practice cluster: `kind create cluster` or `k3d cluster create` (ask first).
- Readiness gates traffic, liveness restarts a stuck pod. Never point liveness at a check that depends on the database.
- Set memory limits always; leave CPU limits off unless you have a reason (they cause throttling).
- Store config in `ConfigMap`, secrets in `Secret` created with `kubectl create secret generic web-env --from-env-file=.env.prod` (ask first).
- Use immutable image tags (`1.4.2` or a git SHA), never `latest`.
- Add `PodDisruptionBudget` with `minAvailable: 2` for 3 replicas.
- Namespaces per environment: `kubectl -n staging ...`.

## Pitfalls
- Pods stuck in `CrashLoopBackOff`: run `kubectl describe pod <name>` and `kubectl logs <name> --previous`.
- `ImagePullBackOff` on private registries: add an `imagePullSecrets` entry.
- Secrets are only base64, not encrypted. Enable encryption at rest or use External Secrets or Sealed Secrets.
- `kubectl delete` on the wrong context: always check `kubectl config current-context` first.

## Done when
- [ ] Deployment, Service and Ingress apply cleanly and `rollout status` succeeds.
- [ ] Probes, requests and memory limits are set on every container.
- [ ] A new image rolls out with zero failed requests.
- [ ] `kubectl rollout undo` was tested once.
