---
id: lang-cpp
title: C++
category: languages
tags: [cpp, cpp20, cmake, raii, stl, vcpkg, performance]
summary: Write modern C++20/23 with RAII, smart pointers, ranges and CMake plus vcpkg, tested with GoogleTest and checked by sanitizers.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# C++

**Use when:** building performance-critical apps, game engines, native desktop tools, Unreal
projects, or modernizing older C++ code.

## Quick start
```bash
winget install Kitware.CMake                           # (ask first)
git clone https://github.com/microsoft/vcpkg && ./vcpkg/bootstrap-vcpkg.sh   # (ask first)
cmake -B build -S . -DCMAKE_TOOLCHAIN_FILE=vcpkg/scripts/buildsystems/vcpkg.cmake
cmake --build build --config Release && ctest --test-dir build
```
```cpp
#include <algorithm>
#include <format>
#include <iostream>
#include <memory>
#include <ranges>
#include <string>
#include <vector>

struct Product { std::string name; double price; };

int main() {
    std::vector<Product> items{{"Oud", 250.0}, {"Musk", 90.0}, {"Amber", 140.0}};
    std::ranges::sort(items, {}, &Product::price);
    for (const auto& p : items | std::views::filter([](auto& p) { return p.price > 100; }))
        std::cout << std::format("{:<8} {:>7.2f} SAR\n", p.name, p.price);
    auto owned = std::make_unique<Product>("Saffron", 60.0);   // no manual delete
}
```

## Core moves
- Rule of zero: let members (`std::string`, `std::vector`, `std::unique_ptr`) manage resources; no raw `new`/`delete`.
- `std::unique_ptr` by default, `std::shared_ptr` only for real shared ownership.
- Pass read-only big objects as `const T&`, sinks by value plus `std::move`.
- Prefer `std::span`, `std::string_view`, `std::optional`, `std::expected` (C++23) for clear interfaces.
- CMake: `target_compile_features(app PRIVATE cxx_std_20)` and `target_link_libraries`, never global flags.
- Warnings: `-Wall -Wextra -Wconversion` or MSVC `/W4 /permissive-`; sanitizers with `-fsanitize=address,undefined`.
- Tests with GoogleTest or Catch2 and `gtest_discover_tests(tests)`.
- Format with `clang-format`, lint with `clang-tidy -checks=modernize-*,bugprone-*`.

## Pitfalls
- Iterator invalidation: `push_back` during iteration over a `std::vector` reallocates; collect then append.
- Dangling `string_view` or reference to a temporary returned from a function.
- Base class without a `virtual` destructor leaks derived resources when deleted via base pointer.
- `std::endl` flushes every line; use `'\n'` in loops.
- Header-defined non-inline functions break the One Definition Rule at link time.

## Done when
- [ ] Builds warning-free on at least one of GCC, Clang or MSVC with C++20.
- [ ] No raw owning pointers in new code.
- [ ] Sanitizer run and GoogleTest suite are green.
- [ ] Dependencies pinned in `vcpkg.json`.
