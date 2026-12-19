---
id: sec-kubernetes-security
title: Kubernetes Security
category: security
tags: [kubernetes, pod-security, rbac, network-policy]
summary: Harden Kubernetes workloads with restricted Pod Security, least-privilege RBAC, default-deny NetworkPolicies and secret hygiene.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Kubernetes Security

**Use when:** Deploying apps to Kubernetes (EKS, AKS, GKE, k3s) or auditing an existing cluster you operate.

## Quick start
```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: shop
  labels: { pod-security.kubernetes.io/enforce: restricted }
---
# Pod spec fragment
securityContext: { runAsNonRoot: true, runAsUser: 10001, seccompProfile: { type: RuntimeDefault } }
containers:
  - name: api
    image: registry.example.sa/api@sha256:...
    securityContext: { allowPrivilegeEscalation: false, readOnlyRootFilesystem: true, capabilities: { drop: [ALL] } }
    resources: { requests: { cpu: 100m, memory: 128Mi }, limits: { memory: 512Mi } }
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: { name: default-deny, namespace: shop }
spec: { podSelector: {}, policyTypes: [Ingress, Egress] }
```

## Core moves
- Label namespaces with Pod Security Admission `restricted` (or `baseline` minimum) to block privileged pods and host mounts.
- Default-deny NetworkPolicy per namespace, then allow only needed flows (ingress controller to api, api to db, DNS egress to kube-dns).
- RBAC: no `cluster-admin` for apps or CI; namespace-scoped Roles; check with `kubectl auth can-i --list --as=system:serviceaccount:shop:api`.
- Set `automountServiceAccountToken: false` for pods that never call the API server.
- Secrets: enable encryption at rest (KMS provider), or use External Secrets Operator with a cloud secret manager.
- Admission policies with Kyverno or Gatekeeper: require image digests from your registry, forbid `:latest`, require resource limits.
- Audit the cluster with `kube-bench` (CIS benchmark) and `trivy k8s --report summary cluster`.
- Keep the control plane and nodes on supported versions (each minor gets about 14 months of support).

## Pitfalls
- NetworkPolicies do nothing without a CNI that enforces them (Calico, Cilium); verify.
- Kubernetes Secrets are base64, not encrypted, unless encryption at rest is configured.
- Exposed dashboards or kubelet ports; keep the API server private or IP-restricted.
- `hostPath` mounts and `privileged: true` in third-party Helm charts; review values before installing.

## Done when
- [ ] All app namespaces enforce restricted or baseline Pod Security.
- [ ] Every namespace has default-deny network policies.
- [ ] No workload service account has cluster-wide rights.
- [ ] kube-bench and Trivy show no unresolved HIGH findings.
