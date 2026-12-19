---
id: sec-container-scanning
title: Container Image Scanning with Trivy
category: security
tags: [containers, trivy, docker, iac]
summary: Scan container images, filesystems and IaC with Trivy, fail CI on fixable criticals, and slim images to shrink findings.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Container Image Scanning with Trivy

**Use when:** Building Docker images or Kubernetes/Terraform configs that need vulnerability and misconfiguration checks before deploy.

## Quick start
```bash
trivy image --severity HIGH,CRITICAL --ignore-unfixed --exit-code 1 myapp:1.4.0
trivy fs --scanners vuln,secret,misconfig .
trivy config ./k8s ./terraform          # IaC misconfigurations
trivy image --format cyclonedx -o sbom.json myapp:1.4.0
```
```yaml
- uses: aquasecurity/trivy-action@0.28.0
  with: { image-ref: "myapp:${{ github.sha }}", severity: "CRITICAL,HIGH", ignore-unfixed: true, exit-code: "1" }
```

## Core moves
- Use small base images: `distroless`, `alpine`, `-slim` or Chainguard; fewer packages means fewer CVEs.
- Multi-stage builds: compile in a builder stage, copy only the artifact into the runtime stage.
- Run as non-root: `USER 10001` in the Dockerfile and `runAsNonRoot: true` in Kubernetes.
- Pin base images by digest (`FROM node:22-slim@sha256:...`) and let Renovate bump them.
- `--ignore-unfixed` focuses CI on what you can act on; track unfixed ones separately.
- Record exceptions in `.trivyignore` with a comment and review date.
- Rescan images in the registry nightly; new CVEs appear after the build.

## Pitfalls
- Scanning only at build time; a clean image today has CVEs next month.
- `latest` tags make scans and rollbacks non-reproducible.
- Secrets baked into layers (`COPY .env`); Trivy `--scanners secret` catches many, `.dockerignore` prevents them.
- Running package upgrades (`apt-get upgrade`) in Dockerfiles hides drift; rebuild from a newer base.

## Done when
- [ ] CI fails on fixable HIGH/CRITICAL image vulnerabilities.
- [ ] Images run as non-root and are pinned by digest.
- [ ] IaC scan has no HIGH misconfigurations.
- [ ] Registry images are rescanned on a schedule.
