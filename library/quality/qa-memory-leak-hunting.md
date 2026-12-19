---
id: qa-memory-leak-hunting
title: Memory Leak Hunting
category: quality
tags: [memory, leaks, heap-snapshot, profiling]
summary: Confirm and locate memory leaks in Node, browsers, Python and .NET with heap snapshot diffs, allocation tracking and retainer paths.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Memory Leak Hunting

**Use when:** Memory grows steadily until the process restarts or OOMs, pods get OOMKilled, or a single-page app slows down over time.

## Quick start
```bash
# Node: snapshots on demand, compare in Chrome DevTools Memory tab
node --heapsnapshot-signal=SIGUSR2 --max-old-space-size=512 server.js
kill -USR2 <pid>    # take snapshot 1, run load, take snapshot 2, compare "Objects allocated between"
# .NET
dotnet-counters monitor -p <pid> System.Runtime        # watch GC heap size
dotnet-gcdump collect -p <pid>                          # open in Visual Studio or PerfView
```
```python
import tracemalloc
tracemalloc.start(25)
snap1 = tracemalloc.take_snapshot()
run_workload()
snap2 = tracemalloc.take_snapshot()
for stat in snap2.compare_to(snap1, "traceback")[:10]: print(stat)
```

## Core moves
- Confirm it is a leak: plot memory over time under steady load; a sawtooth that returns to baseline is normal GC.
- Three-snapshot technique: warm up, snapshot, run the action N times, snapshot, run again, snapshot; objects growing by N are suspects.
- Follow the retainer path to the root holding the object (a cache, a listener array, a closure, a global map).
- Usual suspects: unbounded caches (use LRU with max size), event listeners never removed, timers not cleared, global arrays, closures capturing large objects.
- Frontend: DevTools Memory, 'Detached elements' in Chrome for DOM nodes removed but still referenced; React effects missing cleanup.
- Python: `objgraph.show_growth()` and `gc.get_referrers(obj)`; check C extensions with `memray`.
- .NET: watch for static collections, event handlers not unsubscribed, `IDisposable` not disposed, large object heap fragmentation.
- Reproduce under a lower memory limit to make the leak show faster.

## Pitfalls
- Taking snapshots in production with large heaps can pause the process for seconds; do it on a replica.
- Mistaking caches that warm up for leaks; check if growth plateaus.
- Fixing by raising memory limits or scheduled restarts hides the bug.
- Snapshots contain user data; handle them as sensitive and delete after use.

## Done when
- [ ] Memory plateaus under a 1-hour steady load test.
- [ ] The retaining path of the leak is identified and removed.
- [ ] Caches have size limits and listeners are cleaned up.
- [ ] A soak test or memory metric alert guards against regression.
