---
id: lang-zig
title: Zig
category: languages
tags: [zig, systems, comptime, cross-compile, allocators, c-interop]
summary: Write Zig with explicit allocators, comptime and error unions, cross-compile anywhere and use zig cc as a drop-in C toolchain.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Zig

**Use when:** you want C-level control without hidden allocations or hidden control flow, need
painless cross-compilation, or want to replace a C build with `zig cc`/`build.zig`.

## Quick start
```bash
winget install zig.zig                     # (ask first)
zig version                                # pin it: the std API still changes between 0.x releases
zig init && zig build run && zig build test
zig build -Doptimize=ReleaseSafe -Dtarget=x86_64-linux-musl
```
```zig
// targets Zig 0.15
const std = @import("std");

fn total(prices: []const u32) u64 {
    var sum: u64 = 0;
    for (prices) |p| sum += p;
    return sum;
}

pub fn main() !void {
    var dbg: std.heap.DebugAllocator(.{}) = .init;
    defer _ = dbg.deinit();                       // reports leaks
    const gpa = dbg.allocator();

    var list: std.ArrayList(u32) = .empty;
    defer list.deinit(gpa);
    try list.appendSlice(gpa, &.{ 250, 90, 140 });
    std.debug.print("total = {d} SAR\n", .{total(list.items)});
}

test "total adds prices" {
    try std.testing.expectEqual(@as(u64, 6), total(&.{ 1, 2, 3 }));
}
```

## Core moves
- Every allocating function takes an `std.mem.Allocator`; pick `ArenaAllocator` for request-scoped work.
- Errors are values: `!T` return type, propagate with `try`, handle with `catch |err| switch (err) {...}`.
- `defer` and `errdefer` for cleanup, written right after the acquire.
- `comptime` parameters replace generics and macros: `fn Stack(comptime T: type) type`.
- Build modes: `Debug`, `ReleaseSafe` (keeps bounds and overflow checks), `ReleaseFast`, `ReleaseSmall`.
- Cross-compile C too: `zig cc -target aarch64-linux-gnu main.c -o app`.
- Import C headers: `const c = @cImport(@cInclude("stdio.h"));`.

## Pitfalls
- API churn: examples for 0.11 to 0.13 often fail on 0.14+ (`GeneralPurposeAllocator` became `DebugAllocator`, `ArrayList` became unmanaged). Match docs to `zig version`.
- Unused locals and parameters are compile errors; use `_ = x;` while prototyping.
- Integer overflow panics in Debug/ReleaseSafe; use `+%` for wrapping or `std.math.add` for checked.
- `ReleaseFast` removes safety checks; ship `ReleaseSafe` unless profiling proves otherwise.
- Strings are `[]const u8`; there is no implicit UTF-8 handling, use `std.unicode`.

## Done when
- [ ] `zig build test` passes and `DebugAllocator` reports no leaks.
- [ ] Zig version pinned in README or `build.zig.zon` (`minimum_zig_version`).
- [ ] Release built with `ReleaseSafe` for every target OS.
