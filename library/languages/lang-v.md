---
id: lang-v
title: V
category: languages
tags: [v, vlang, compiled, simple, fast-compile]
summary: Write V programs with immutable-by-default variables, option and result types, fast compiles and v test, while respecting its pre-1.0 status.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# V

**Use when:** you want a small, Go-like compiled language with very fast builds for a CLI or
small tool, and you accept that the language and std library are still changing.

## Quick start
```bash
git clone --depth=1 https://github.com/vlang/v && cd v && make     # (ask first)  Windows: make.bat
./v symlink                                                         # (ask first) puts v on PATH
v run shop.v
v -prod shop.v                     # optimized build
v test .                           # runs *_test.v files
v fmt -w .
```
```v
struct Product {
	name  string
	price f64
}

fn find(items []Product, name string) ?Product {
	for p in items {
		if p.name == name {
			return p
		}
	}
	return none
}

fn parse_qty(s string) !int {
	n := s.int()
	if n <= 0 {
		return error('invalid quantity: ${s}')
	}
	return n
}

fn main() {
	items := [Product{name: 'Oud', price: 250.0}, Product{name: 'Musk', price: 90.0}]
	for p in items.filter(it.price > 100) {
		println('${p.name}: ${p.price:.2f} SAR')
	}
	p := find(items, 'Saffron') or { Product{name: 'none'} }
	println(p.name)
	qty := parse_qty('3') or { panic(err) }
	println(qty)
}
```

## Core moves
- Variables are immutable unless declared `mut`; struct fields need `mut:` sections to change.
- `?T` for optional values, `!T` for results; handle with `or { ... }` or propagate with `!`.
- `filter`, `map`, `any`, `all` take `it` expressions: `nums.map(it * 2)`.
- Tests live in `*_test.v` with `fn test_name() { assert x == y }`.
- C interop: `#include "header.h"` and `fn C.puts(&char) int`.
- Memory: GC by default; `-autofree` is experimental, do not rely on it in production.
- Upgrade the compiler with `v up` and re-run tests after every upgrade.

## Pitfalls
- Pre-1.0: syntax and modules change; pin a commit hash for anything you ship.
- Some advertised features are incomplete; verify with a small test before designing around them.
- Third-party module ecosystem is small; check `vpm` packages are maintained.
- Shadowing is not allowed; reusing a name in an inner scope is a compile error.

## Done when
- [ ] `v test .` passes and `v fmt -verify .` is clean.
- [ ] Compiler commit pinned in the README.
- [ ] `v -prod` build runs on every target OS.
