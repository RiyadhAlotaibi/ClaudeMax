---
id: report-performance
title: Performance Report
category: reports
tags: [performance, k6, load-test, latency, percentiles, web-vitals]
summary: Report web and API performance with percentiles, load test results from k6, before and after comparisons and clear budgets.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Performance Report

**Use when:** after a load test, an optimisation, or before a big sale (White Friday, Ramadan) to prove the system will hold.

## Quick start
Load test a system the user owns (ask first, it generates real traffic):
```javascript
// load.js, run with: k6 run --summary-export=k6.json load.js
import http from "k6/http"; import { check, sleep } from "k6";
export const options = {
  stages: [{ duration: "2m", target: 100 }, { duration: "5m", target: 500 }, { duration: "1m", target: 0 }],
  thresholds: { http_req_duration: ["p(95)<800", "p(99)<1500"], http_req_failed: ["rate<0.01"] },
};
export default function () {
  const r = http.get("https://staging.example-shop.sa/products/oud-royal");
  check(r, { "status 200": (x) => x.status === 200 });
  sleep(1);
}
```
Read the summary:
```python
import json
m = json.load(open("k6.json"))["metrics"]
d = m["http_req_duration"]
print(f'p50 {d["med"]:.0f} ms, p95 {d["p(95)"]:.0f} ms, max {d["max"]:.0f} ms, '
      f'errors {m["http_req_failed"]["value"]*100:.2f}%, rps {m["http_reqs"]["rate"]:.1f}')
```

## Core moves
- Report percentiles (p50, p95, p99), never only averages. Users feel the tail.
- Budgets to judge against: API p95 under 800 ms, error rate under 1%, page LCP under 2.5 s on 4G mobile, JS under 200 KB gzip on product pages.
- Before and after table with the same test, same data, same environment, and percent change.
- State the load model: virtual users, ramp, think time, peak requests per second, test duration.
- Pair latency with resource graphs (CPU, memory, DB connections) to show the bottleneck.
- Capacity statement: "Handles 500 concurrent users at p95 640 ms; first saturation is the DB pool at 620 users."
- Web pages: run Lighthouse 3 times and report the median, or use field data from CrUX.

## Pitfalls
- Load testing production during business hours or a third party API you do not own. Use staging or agreed windows.
- Testing from the same machine as the server hides network cost.
- A single run is noise. Repeat at least 3 times and report the spread.

## Done when
- [ ] Load model, environment and date are stated.
- [ ] p50, p95, p99 and error rate are reported against budgets.
- [ ] Bottleneck identified with evidence.
- [ ] Before and after numbers use identical test conditions.
