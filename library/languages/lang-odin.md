---
id: lang-odin
title: Odin
category: languages
tags: [odin, systems, gamedev, data-oriented, allocators, raylib]
summary: Write data-oriented Odin for games and tools with explicit allocators, context, defer, multiple returns and built-in vendor libraries.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Odin

**Use when:** building games, renderers or performance tools where you want C-like control,
simpler syntax, and bundled bindings (raylib, SDL, Vulkan, OpenGL).

## Quick start
```bash
# download a release from github.com/odin-lang/Odin/releases and add it to PATH (ask first)
odin run .                        # build and run the package in this folder
odin build . -o:speed -out:shop
odin test .
odin check . -vet -strict-style
```
```odin
package main

import "core:fmt"
import "core:strconv"

Product :: struct {
	name:  string,
	price: f64,
}

parse_qty :: proc(s: string) -> (qty: int, ok: bool) {
	qty = strconv.parse_int(s) or_return
	return qty, qty > 0
}

main :: proc() {
	items: [dynamic]Product
	defer delete(items)
	defer free_all(context.temp_allocator)
	append(&items, Product{"Oud", 250}, Product{"Musk", 90}, Product{"Amber", 140})

	for p in items {
		if p.price > 100 do fmt.printf("%-8s %8.2f SAR\n", p.name, p.price)
	}
	if qty, ok := parse_qty("3"); ok {
		fmt.println("qty:", qty)
	}
}
```

## Core moves
- Every allocation uses `context.allocator`; scratch work goes to `context.temp_allocator` and `free_all` per frame.
- Wrap `main` with `mem.Tracking_Allocator` in debug builds to report leaks.
- Errors are values: multiple returns `(T, bool)` or `(T, Error)`, propagate with `or_return`.
- `defer` right after acquiring a resource.
- `#soa` arrays and `distinct` types for data-oriented, type-safe layouts.
- Vendor packages: `import rl "vendor:raylib"` gives a game window with no extra install.
- Tests: `@(test) total_test :: proc(t: ^testing.T) { testing.expect(t, 1 + 1 == 2) }`.

## Pitfalls
- Forgetting `delete`/`free` leaks; there is no GC.
- Slices from `[dynamic]` arrays dangle after `append` reallocates.
- `-o:speed` keeps bounds checks; `-no-bounds-check` removes them, only after profiling.
- The language is pre-1.0 and core packages still change; pin the release (`dev-2025-xx`).

## Done when
- [ ] `odin check . -vet -strict-style` passes.
- [ ] Tracking allocator reports zero leaks.
- [ ] `odin test .` passes on the pinned release.
