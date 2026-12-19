---
id: lang-mojo
title: Mojo
category: languages
tags: [mojo, ai, performance, simd, python-interop, gpu]
summary: Speed up Python-style numeric and AI code with Mojo structs, fn signatures, SIMD and GPU kernels while calling Python libraries.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Mojo

**Use when:** a Python hot loop or kernel needs C-level or GPU speed, and you want Python-like
syntax with Python library interop, on Linux, macOS or WSL.

## Quick start
```bash
curl -fsSL https://pixi.sh/install.sh | sh                                      # (ask first)
pixi init shop -c https://conda.modular.com/max-nightly/ -c conda-forge && cd shop
pixi add mojo                                                                  # (ask first)
pixi run mojo run hello.mojo
pixi run mojo build hello.mojo -o hello && ./hello
```
```mojo
from python import Python

fn total(prices: List[Float64]) -> Float64:
    var s: Float64 = 0
    for p in prices:
        s += p
    return s

fn scaled(x: SIMD[DType.float32, 8], k: Float32) -> SIMD[DType.float32, 8]:
    return x * k            # one vector instruction for 8 lanes

def main():
    var prices = List[Float64](250.0, 90.0, 140.0)
    print("total:", total(prices))
    print(scaled(SIMD[DType.float32, 8](1.0), 1.15))
    var np = Python.import_module("numpy")
    print(np.arange(5).sum())
```

## Core moves
- `fn` gives strict, typed, compiled functions; `def` is looser and may raise.
- Declare locals with `var`; arguments are borrowed (read-only) by default, use `mut` or `owned` to change that.
- `struct` types are value types with compile-time layout, much faster than Python objects.
- `SIMD[DType.float32, N]` and `vectorize`/`parallelize` from the standard library for CPU speed.
- GPU kernels via the `gpu` package on supported NVIDIA and AMD GPUs.
- Python interop: `Python.import_module("numpy")`; calls into Python must be in a function that can raise.
- Benchmark with the `benchmark` module and compare against the original Python.

## Pitfalls
- Mojo changes fast between releases (decorators, iteration and ownership keywords); pin the version in `pixi.toml` and read the changelog before upgrading.
- No native Windows support; use WSL 2.
- Python objects passed into hot loops stay slow; convert to Mojo types first.
- Copying large structs by accident; check which traits a struct conforms to (`Copyable`, `Movable`).

## Done when
- [ ] Mojo version pinned in `pixi.toml` and the build passes on it.
- [ ] Measured speedup against the Python baseline is recorded.
- [ ] Results match the Python version within tolerance.
