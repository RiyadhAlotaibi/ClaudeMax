---
id: lang-chapel
title: Chapel
category: languages
tags: [chapel, hpc, parallel, distributed, locales, mason]
summary: Write parallel and distributed Chapel with forall, reduce intents, domains, locales and Mason, scaling from a laptop to a cluster.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Chapel

**Use when:** you need parallel or distributed performance (simulations, graph analytics, data
processing at scale) with code that reads like Python rather than MPI plus C.

## Quick start
```bash
brew install chapel                          # (ask first)  Linux: distro packages; Windows: WSL or docker run --rm -it chapel/chapel
chpl --fast shop.chpl -o shop
./shop --n=10000000                          # config const values come from the command line
mason new shopproj && cd shopproj && mason build && mason test
```
```chapel
config const n = 1_000_000;

const prices = [25000, 9000, 14000];
const total = + reduce prices;
writeln("total: ", total, " halalas");

var a: [1..n] real;
forall i in a.domain do
  a[i] = i * 1.15;

var s = 0.0;
forall x in a with (+ reduce s) do
  s += x;
writeln("sum: ", s);

coforall loc in Locales do on loc do
  writeln("hello from locale ", here.id, " of ", numLocales);
```

## Core moves
- `config const` turns any constant into a command-line flag (`--n=...`).
- `forall` for data parallelism, `coforall` for one task per item, `begin`/`sync` for async tasks.
- Outer variables are `const` inside `forall` by default; use `with (+ reduce s)` or `with (ref x)` intents.
- Domains describe index sets; distributed domains (`blockDist.createDomain({1..n})`) spread arrays across nodes.
- `on loc do` moves computation to the node holding the data; keep work near data.
- Build with `--fast` for benchmarks; default builds keep bounds and nil checks.
- Mason manages packages and tests (`mason test` runs `test/*.chpl`); use `UnitTest` module assertions.

## Pitfalls
- Assigning to an outer variable inside `forall` without an intent is a compile error or a race.
- Multi-locale runs need `CHPL_COMM` (e.g. `gasnet`, `ofi`) set at build time, not only at runtime.
- Compile times are long for big programs; iterate on small inputs.
- Timing without `--fast` gives misleading numbers.

## Done when
- [ ] Builds with `--fast` and matches serial results on small input.
- [ ] Every `forall` that writes shared state uses an explicit intent.
- [ ] Scaling measured at 1, 2 and 4 locales (or cores) and recorded.
