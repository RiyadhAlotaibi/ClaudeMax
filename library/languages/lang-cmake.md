---
id: lang-cmake
title: CMake
category: languages
tags: [cmake, c, cpp, build-system, ninja, presets]
summary: Write modern target-based CMake for C and C++ with presets, Ninja, FetchContent, CTest and installable packages.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CMake

**Use when:** configuring builds for C or C++ projects (libraries, apps, tests), adding dependencies, or fixing a messy legacy `CMakeLists.txt`.

## Quick start
```bash
cmake --version                                  # 3.25+ recommended
cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build -j
ctest --test-dir build --output-on-failure
cmake --preset dev && cmake --build --preset dev # with CMakePresets.json
cmake --install build --prefix ./dist
```

## Snippet
```cmake
cmake_minimum_required(VERSION 3.25)
project(shop VERSION 1.2.0 LANGUAGES CXX)

set(CMAKE_EXPORT_COMPILE_COMMANDS ON)

include(FetchContent)
FetchContent_Declare(fmt
  GIT_REPOSITORY https://github.com/fmtlib/fmt.git
  GIT_TAG 11.0.2
  GIT_SHALLOW TRUE)
FetchContent_MakeAvailable(fmt)

add_library(shop_core src/cart.cpp src/pricing.cpp)
target_include_directories(shop_core PUBLIC
  $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
  $<INSTALL_INTERFACE:include>)
target_compile_features(shop_core PUBLIC cxx_std_20)
target_link_libraries(shop_core PRIVATE fmt::fmt)
target_compile_options(shop_core PRIVATE
  $<$<CXX_COMPILER_ID:GNU,Clang>:-Wall -Wextra -Wpedantic>
  $<$<CXX_COMPILER_ID:MSVC>:/W4>)

add_executable(shop_cli app/main.cpp)
target_link_libraries(shop_cli PRIVATE shop_core)

include(CTest)
if(BUILD_TESTING)
  add_executable(shop_tests tests/test_pricing.cpp)
  target_link_libraries(shop_tests PRIVATE shop_core)
  add_test(NAME pricing COMMAND shop_tests)
endif()

install(TARGETS shop_core shop_cli EXPORT shopTargets)
install(DIRECTORY include/ DESTINATION include)
install(EXPORT shopTargets NAMESPACE shop:: DESTINATION lib/cmake/shop)
```

## Core moves
- Think in targets: `target_include_directories`, `target_link_libraries`, `target_compile_features`, `target_compile_definitions`.
- `PUBLIC` flows to consumers, `PRIVATE` stays inside, `INTERFACE` is for consumers only (header-only libs).
- Out-of-source builds only (`-B build`); use Ninja for speed.
- Share settings with `CMakePresets.json` (configure, build and test presets) instead of long command lines.
- Dependencies: `find_package(X CONFIG REQUIRED)` for installed ones (vcpkg, Conan), `FetchContent` with a pinned tag otherwise.
- `CMAKE_EXPORT_COMPILE_COMMANDS ON` gives clangd and clang-tidy accurate flags.

## Pitfalls
- Global `include_directories`, `add_definitions` and `link_libraries` leak into every target; use target commands.
- Setting `CMAKE_CXX_FLAGS` by string concatenation breaks multi-config generators and MSVC; use `target_compile_options` with generator expressions.
- `file(GLOB ...)` misses new files until reconfigure; list sources or add `CONFIGURE_DEPENDS`.
- `CMAKE_BUILD_TYPE` is ignored by multi-config generators (Visual Studio, Ninja Multi-Config); pass `--config Release` to build.
- FetchContent without a pinned tag or hash makes builds non-reproducible.

## Done when
- [ ] Fresh configure and build succeed with `-G Ninja` on each target OS.
- [ ] `ctest --output-on-failure` passes.
- [ ] No directory-wide `include_directories` or raw flag strings remain.
- [ ] `cmake --install` output can be consumed with `find_package(shop CONFIG)`.
