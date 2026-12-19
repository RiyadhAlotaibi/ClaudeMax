---
id: ops-prometheus-grafana
title: Monitoring with Prometheus and Grafana
category: devops
tags: [prometheus, grafana, metrics, alerting, node-exporter, observability]
summary: Collect app and server metrics with Prometheus, chart them in Grafana and alert on the four golden signals.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Monitoring with Prometheus and Grafana

**Use when:** you need to see request rate, errors, latency and resource use over time, and be alerted before users complain.

## Quick start
```yaml
# compose.monitoring.yaml
services:
  prometheus:
    image: prom/prometheus:v2.55.0
    volumes: ["./prometheus.yml:/etc/prometheus/prometheus.yml", "prom:/prometheus"]
    ports: ["127.0.0.1:9090:9090"]
  grafana:
    image: grafana/grafana:11.3.0
    ports: ["127.0.0.1:3001:3000"]
    volumes: ["grafana:/var/lib/grafana"]
  node:
    image: prom/node-exporter:v1.8.2
    pid: host
volumes: { prom: {}, grafana: {} }
```
```yaml
# prometheus.yml
global: { scrape_interval: 15s }
scrape_configs:
  - job_name: node
    static_configs: [{ targets: ["node:9100"] }]
  - job_name: app
    static_configs: [{ targets: ["host.docker.internal:3000"] }]
```
```bash
docker compose -f compose.monitoring.yaml up -d     # (ask first)
```

## Core moves
- Expose `/metrics` in the app: `prom-client` (Node), `prometheus-fastapi-instrumentator` (Python), `prometheus-net` (.NET).
- Track the golden signals: traffic, errors, latency (p95, p99), saturation (CPU, memory, disk).
- Useful queries: `rate(http_requests_total{status=~"5.."}[5m])`, `histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))`.
- Import ready dashboards in Grafana by ID: 1860 for Node Exporter Full.
- Alert on symptoms users feel (error rate above 2 percent for 5 minutes, p95 above 1 s), not on every CPU spike.
- Route alerts with Alertmanager or Grafana alerting to email, Slack or Telegram.
- Keep Prometheus and Grafana on localhost or behind auth; never expose them publicly without a login.

## Pitfalls
- High-cardinality labels (user id, full URL) explode memory; label by route template instead.
- Default Grafana login `admin/admin` left unchanged; change it on first start.
- Retention default is 15 days; set `--storage.tsdb.retention.time=30d` if you need more and have disk.
- Alerts with no runbook link get ignored; add a short "what to do" to each.

## Done when
- [ ] App and server metrics appear in Prometheus targets as UP.
- [ ] A Grafana dashboard shows traffic, errors, latency and saturation.
- [ ] At least two symptom alerts are firing to a real channel in a test.
- [ ] Monitoring UIs are not publicly reachable without auth.
