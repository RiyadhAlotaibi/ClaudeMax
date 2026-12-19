---
id: lang-rust
title: Rust
category: languages
tags: [rust, systems, memory-safety, cargo, async, tokio, clippy]
summary: Build fast, memory-safe programs and CLIs with Cargo, ownership, Result-based errors, Tokio async, clippy and cargo test.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Rust

**Use when:** you need C-level speed with memory safety: CLIs, servers, WebAssembly, embedded,
or replacing a slow Python/Node hot path.

## Quick start
```bash
winget install Rustlang.Rustup             # (ask first)  Linux/macOS: curl https://sh.rustup.rs -sSf | sh
cargo new shop && cd shop
cargo add anyhow serde --features serde/derive serde_json   # (ask first)
cargo run && cargo test && cargo clippy -- -D warnings && cargo fmt
```
```rust
use anyhow::{Context, Result};
use serde::Deserialize;

#[derive(Debug, Deserialize)]
struct Product { name: String, price: f64 }

fn load(path: &str) -> Result<Vec<Product>> {
    let text = std::fs::read_to_string(path).with_context(|| format!("reading {path}"))?;
    Ok(serde_json::from_str(&text)?)
}

fn main() -> Result<()> {
    let mut items = load("products.json")?;
    items.sort_by(|a, b| a.price.total_cmp(&b.price));
    for p in items.iter().filter(|p| p.price > 100.0) {
        println!("{:<10} {:>8.2}", p.name, p.price);
    }
    Ok(())
}
```

## Core moves
- Borrow (`&T`, `&mut T`) by default; take ownership only when the function stores or consumes the value.
- Errors: `anyhow` in binaries, `thiserror` for library error enums; propagate with `?`.
- Iterators (`iter().filter().map().collect()`) compile to tight loops; prefer them over index loops.
- Async: `tokio = { version = "1", features = ["full"] }` and `#[tokio::main]`; use `reqwest` for HTTP.
- CLI parsing with `clap` derive; logging with `tracing` + `tracing-subscriber`.
- Release builds: `cargo build --release`; add `lto = true` and `codegen-units = 1` for max speed.
- Gate CI on `cargo fmt --check`, `cargo clippy -- -D warnings`, `cargo test`.

## Pitfalls
- Fighting the borrow checker with `.clone()` everywhere; restructure into smaller scopes or pass references.
- `unwrap()` in production paths panics; use `?` or `expect("why it cannot fail")`.
- Holding a `std::sync::Mutex` guard across `.await`; use `tokio::sync::Mutex` or drop the guard first.
- Blocking I/O inside async tasks stalls the runtime; wrap in `tokio::task::spawn_blocking`.
- Debug builds are 10x to 50x slower; benchmark only with `--release`.

## Done when
- [ ] `cargo clippy -- -D warnings` and `cargo fmt --check` pass.
- [ ] `cargo test` green, including doc tests.
- [ ] No `unwrap()` on user-controlled input.
- [ ] `Cargo.lock` committed for binaries.
