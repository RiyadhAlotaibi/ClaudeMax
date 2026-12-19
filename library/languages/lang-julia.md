---
id: lang-julia
title: Julia
category: languages
tags: [julia, scientific, data, multiple-dispatch, performance, plots]
summary: Write fast Julia for science and data with juliaup, project environments, multiple dispatch, broadcasting and type-stable code.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Julia

**Use when:** numerical computing, simulations, optimization (JuMP), differential equations or
data analysis where Python is too slow and C++ is too much work.

## Quick start
```bash
winget install julia -s msstore           # (ask first)  Linux/macOS: curl -fsSL https://install.julialang.org | sh
julia --project=. -e 'using Pkg; Pkg.add(["DataFrames", "CSV", "BenchmarkTools"])'   # (ask first)
julia --project=. src/shop.jl
julia --project=. -e 'using Pkg; Pkg.test()'
```
```julia
using Statistics, Printf

struct Product
    name::String
    price::Float64
end

vat(p::Product) = p.price * 1.15
vat(x::Real) = x * 1.15                  # multiple dispatch: same name, different types

function price_stats(items::Vector{Product})
    prices = [p.price for p in items]
    return (mean = mean(prices), max = maximum(prices), with_vat = vat.(prices))
end

items = [Product("Oud", 250), Product("Musk", 90), Product("Amber", 140)]
s = price_stats(items)
@printf("mean %.2f, max %.2f\n", s.mean, s.max)
println(filter(p -> p.price > 100, items) .|> (p -> p.name))
```

## Core moves
- One environment per project: `Project.toml` plus `Manifest.toml`, always run with `--project=.`.
- Write code in functions; globals are slow unless `const`.
- Keep functions type-stable; check with `@code_warntype f(x)` (red `Any` means slow).
- Broadcasting with the dot: `sin.(x) .+ 1` fuses into one loop with no temporaries.
- Benchmark with `BenchmarkTools`: `@btime f($x)`, never with the first `@time` (it includes compilation).
- Develop with `Revise.jl` so edits reload without restarting.
- Tests: `using Test; @testset "vat" begin @test isapprox(vat(100.0), 115.0) end` in `test/runtests.jl`.

## Pitfalls
- First call latency (compilation); use `PackageCompiler.jl` or precompile workloads for CLIs.
- Arrays are 1-based and column-major; loop the first index innermost.
- Abstract field types (`x::Real` in a struct) kill performance; use concrete types or parameters.
- Slices copy by default; use `@views` to avoid allocations.

## Done when
- [ ] `Pkg.test()` passes and `Manifest.toml` is committed for apps.
- [ ] Hot functions show no `Any` in `@code_warntype`.
- [ ] Benchmarks recorded with `@btime`.
