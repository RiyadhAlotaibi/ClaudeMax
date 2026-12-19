---
id: ops-gha-rust-ci
title: GitHub Actions CI for Rust
category: devops
tags: [github-actions, ci, rust, cargo, clippy, rustfmt]
summary: Rust CI with toolchain pinning, Swatinem cache, fmt, clippy with denied warnings, tests and release builds.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GitHub Actions CI for Rust

**Use when:** a Cargo project or workspace needs format, lint and test checks without 20 minute builds.

## Quick start
```yaml
# .github/workflows/rust.yml
name: Rust
on: [push, pull_request]
permissions: { contents: read }
env:
  CARGO_TERM_COLOR: always
  RUSTFLAGS: "-D warnings"
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: dtolnay/rust-toolchain@stable
        with: { components: "rustfmt, clippy" }
      - uses: Swatinem/rust-cache@v2
      - run: cargo fmt --all -- --check
      - run: cargo clippy --all-targets --all-features
      - run: cargo test --all-features --locked
```

## Core moves
- Pin the toolchain in `rust-toolchain.toml` (`[toolchain] channel = "1.83"`) for reproducible builds.
- `Swatinem/rust-cache` caches `target/` and the registry; second runs drop from minutes to seconds.
- `--locked` fails if `Cargo.lock` is stale; commit the lockfile for binaries.
- Check minimum supported Rust version with a second job on the `rust-version` from `Cargo.toml`.
- Audit dependencies: `cargo install cargo-audit` (ask first) then `cargo audit`, or use `rustsec/audit-check`.
- Faster test runner: `cargo nextest run` via `taiki-e/install-action@nextest`.
- Release binaries per OS with a matrix of `ubuntu-latest`, `macos-latest`, `windows-latest` and `cargo build --release`.

## Pitfalls
- `RUSTFLAGS` changes invalidate the whole cache; keep it identical across jobs.
- Clippy warnings added by a new toolchain break CI suddenly; pin the toolchain.
- Huge caches over 10 GB get evicted; clean with `cargo sweep` or limit cached targets.

## Done when
- [ ] fmt, clippy and tests pass with warnings denied.
- [ ] Cache restores on repeat runs.
- [ ] Toolchain is pinned in the repo.
- [ ] `Cargo.lock` is committed for application crates.
