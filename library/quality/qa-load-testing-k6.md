---
id: qa-load-testing-k6
title: Load Testing with k6
category: quality
tags: [performance, k6, load-testing, slo]
summary: Script k6 load, stress, spike and soak tests with thresholds tied to SLOs, run them safely, and read the results.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Load Testing with k6

**Use when:** Before a launch or sale (White Friday, Ramadan), after a big change, or to find the breaking point of your own API or site.

## Quick start
```js
// load.js  run: k6 run load.js
import http from 'k6/http';
import { check, sleep } from 'k6';
export const options = {
  stages: [ { duration: '2m', target: 50 }, { duration: '5m', target: 200 }, { duration: '2m', target: 0 } ],
  thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<400', 'p(99)<1000'] },
};
export default function () {
  const res = http.get(`${__ENV.BASE_URL}/api/products?page=1`);
  check(res, { 'status 200': (r) => r.status === 200 });
  sleep(Math.random() * 2 + 1);       // think time
}
```

## Core moves
- Only test systems you own or have written permission for; warn the hosting provider or CDN if required.
- Test types: smoke (1 to 5 VUs), load (expected peak), stress (beyond peak), spike (sudden jump), soak (hours at normal load).
- Thresholds make the run pass or fail: tie them to SLOs such as p95 under 400 ms and errors under 1 percent.
- Model real journeys: browse, search, add to cart, checkout, with think time and realistic data from `SharedArray` CSV.
- Use an open model (`constant-arrival-rate` executor) to test requests per second independent of response time.
- Watch the server side during the run: CPU, memory, DB connections, slow query log, queue depth.
- Run from a machine close to users or k6 Cloud; a laptop on Wi-Fi measures your Wi-Fi.
- Compare runs over time: export with `--out json=results.json` or to Prometheus/Grafana.

## Pitfalls
- Load testing production checkout with real payments; use a sandbox gateway and test accounts.
- Hitting only cached endpoints gives false confidence.
- No ramp-down hides recovery problems; watch error rates after the peak.
- CDN or WAF blocks the generator and you measure the block page; allowlist the test IPs.

## Done when
- [ ] Thresholds encode the SLOs and the run passes at expected peak plus 50 percent.
- [ ] Breaking point and first bottleneck are documented.
- [ ] A smoke load test runs in CI on main.
- [ ] Results are stored for comparison with the next release.
