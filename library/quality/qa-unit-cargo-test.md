---
id: qa-unit-cargo-test
title: Rust Testing with cargo test
category: quality
tags: [rust, cargo, unit-tests, nextest]
summary: Test Rust crates with unit and integration tests, doc tests, cargo-nextest, proptest and insta snapshots.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Rust Testing with cargo test

**Use when:** Writing or speeding up tests for Rust libraries, CLIs or services.

## Quick start
```rust
// src/price.rs
pub fn with_vat(halalas: u64) -> u64 { (halalas * 115 + 50) / 100 }

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn adds_fifteen_percent() { assert_eq!(with_vat(10_000), 11_500); }
    #[test]
    #[should_panic(expected = "overflow")]
    fn overflow_panics_in_debug() { with_vat(u64::MAX); }
}
```
```bash
cargo test                       # unit, integration (tests/), doc tests
cargo test with_vat -- --nocapture
cargo install cargo-nextest      # (ask first)
cargo nextest run
```

## Core moves
- Unit tests live next to code in `#[cfg(test)] mod tests`; integration tests in `tests/*.rs` use only the public API.
- Doc examples in `///` comments run as tests, keeping docs honest.
- Return `Result<(), Box<dyn Error>>` from tests to use `?` instead of unwrap chains.
- cargo-nextest runs each test in its own process, faster and with better flaky-test retries (`--retries 2`).
- Property tests with `proptest!` for parsers and math (qa-property-based-testing).
- Snapshot complex output with `insta::assert_snapshot!` and review with `cargo insta review`.
- Async tests: `#[tokio::test]`; time control with `tokio::time::pause()`.
- Run under Miri for unsafe code: `cargo +nightly miri test`.

## Pitfalls
- Tests printing nothing because output is captured; use `-- --nocapture` when debugging.
- Shared global state across threads; tests run in parallel by default (`--test-threads=1` only as diagnosis).
- Integration tests in `tests/` cannot see private items; test those in unit modules.
- Feature-gated code untested; run `cargo test --all-features` in CI.

## Done when
- [ ] `cargo test --all-features` passes.
- [ ] `cargo clippy -- -D warnings` is clean.
- [ ] Public API examples compile as doc tests.
- [ ] Parsers have property or snapshot tests.
