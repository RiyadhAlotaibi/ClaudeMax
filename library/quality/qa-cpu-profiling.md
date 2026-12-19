---
id: qa-cpu-profiling
title: CPU Profiling
category: quality
tags: [profiling, flamegraph, performance, cpu]
summary: Find CPU hot paths with sampling profilers (node --cpu-prof, py-spy, dotnet-trace, pprof) and read flame graphs to fix the right code.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CPU Profiling

**Use when:** A request, job or CLI is slow or CPU is pegged and you need evidence of where time goes before optimizing.

## Quick start
```bash
# Node
node --cpu-prof --cpu-prof-dir=./prof server.js     # open .cpuprofile in Chrome DevTools Performance
npx 0x server.js                                    # flame graph HTML (ask first to install)
# Python, sampling a running process without code changes
py-spy record -o profile.svg --pid <pid> --duration 30
py-spy top --pid <pid>
# .NET
dotnet-trace collect -p <pid> --profile cpu-sampling --duration 00:00:30
# Go
go test -bench=. -cpuprofile cpu.out && go tool pprof -http=:8080 cpu.out
```

## Core moves
- Measure before optimizing: reproduce the slow path with a benchmark or load test and record a baseline number.
- Use sampling profilers in realistic conditions; instrumenting profilers distort short functions.
- Flame graphs: width is time; look for wide plateaus at the top (self time) and unexpectedly wide library frames.
- Typical wins: N+1 queries, JSON serialization of huge objects, regex in hot loops, sync crypto or compression on the event loop, repeated work that can be cached.
- Node: blocked event loop shows as long tasks; measure with `perf_hooks.monitorEventLoopDelay()`.
- Linux system-wide: `perf record -g -p <pid>` then `perf script` into FlameGraph or speedscope.app.
- After a change, re-run the same benchmark and compare (hyperfine for CLIs: `hyperfine 'old' 'new'`).

## Pitfalls
- Profiling debug builds; .NET and Rust debug builds have very different hot paths from release.
- Optimizing code that is 2 percent of the profile.
- Profiling on a laptop with thermal throttling and treating numbers as exact.
- Production profiling without overhead limits; keep sampling short and on one instance.

## Done when
- [ ] A profile identifies the top hot path with evidence.
- [ ] The fix shows a measured improvement against the baseline.
- [ ] A benchmark or perf test guards the path.
- [ ] Profiles and numbers are attached to the PR.
