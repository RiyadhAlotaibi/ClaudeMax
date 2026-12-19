---
id: lang-hare
title: Hare
category: languages
tags: [hare, systems, qbe, minimal, linux, bsd]
summary: Write small, explicit Hare systems programs on Linux and BSD with tagged unions for errors, defer, manual memory and hare test.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Hare

**Use when:** writing simple, stable systems tools, daemons or OS components on Linux or
FreeBSD/NetBSD/OpenBSD, where a small language with no hidden behavior is the goal.

## Quick start
```bash
sudo apt install hare                          # (ask first)  or build qbe, harec and hare from harelang.org
hare run main.ha
hare build -o shop main.ha
hare test
```
```hare
// targets Hare 0.24 or newer
use fmt;
use strconv;

type invalid = !void;

fn parse_qty(s: str) (uint | invalid) = {
	match (strconv::stou(s)) {
	case let n: uint =>
		if (n == 0) return invalid;
		return n;
	case =>
		return invalid;
	};
};

fn total(prices: []uint) uint = {
	let sum = 0u;
	for (let p .. prices) sum += p;
	return sum;
};

export fn main() void = {
	const prices: [_]uint = [25000, 9000, 14000];
	fmt::printfln("total: {} halalas", total(prices))!;
	match (parse_qty("x")) {
	case let n: uint => fmt::println(n)!;
	case invalid => fmt::println("bad quantity")!;
	};
};

@test fn total_adds() void = {
	assert(total([1u, 2u, 3u]) == 6);
};
```

## Core moves
- Errors are tagged unions marked with `!`; handle with `match`, propagate with `?`, or assert with `!`.
- `defer` right after acquiring memory or file handles: `defer free(buf);`.
- Manual memory: `alloc` and `free`; slices are pointer plus length with bounds checks.
- Modules are directories; `use` imports them, `export` makes symbols public.
- Tests are `@test` functions run by `hare test`.
- Cross-compile by setting the target architecture with `hare build -a aarch64`.

## Pitfalls
- No Windows or macOS support by design; target Linux or BSD only.
- No generics; write concrete functions or use `*opaque` carefully.
- Using `!` on a fallible call aborts the program on error; acceptable in `main`, not in libraries.
- The standard library is intentionally small; check before planning network or crypto features.

## Done when
- [ ] `hare test` passes.
- [ ] Every allocation has a matching `free` or `defer free`.
- [ ] Library code propagates errors with `?` instead of asserting.
