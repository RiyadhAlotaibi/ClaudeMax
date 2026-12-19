---
id: api-rust-axum-actix
title: Rust APIs with Axum and Actix Web
category: backend
tags: [rust, axum, actix-web, tokio, sqlx]
summary: Build memory-safe, very fast Rust web services with Axum or Actix Web, Tokio, SQLx compile-checked queries and tower middleware.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Rust APIs with Axum and Actix Web

**Use when:** you need maximum throughput with low memory and strong correctness guarantees, for gateways, realtime services or hot paths.

## Quick start: Axum (default choice)
```bash
cargo new shop-api && cd shop-api
cargo add axum anyhow tokio -F tokio/full && cargo add serde -F derive && cargo add serde_json   # (ask first)
cargo add sqlx -F runtime-tokio,postgres,macros && cargo add tower-http -F trace,cors,timeout && cargo add tracing tracing-subscriber   # (ask first)
```
```rust
use axum::{extract::{Path, State}, http::StatusCode, routing::{get, post}, Json, Router};
use serde::{Deserialize, Serialize};
use sqlx::PgPool;
use std::time::Duration;
use tower_http::{timeout::TimeoutLayer, trace::TraceLayer};

#[derive(Serialize, sqlx::FromRow)]
struct Order { id: String, status: String, total_halalas: i64 }
#[derive(Deserialize)]
struct NewOrder { customer_id: String, total_halalas: i64 }

async fn get_order(State(db): State<PgPool>, Path(id): Path<String>) -> Result<Json<Order>, StatusCode> {
    sqlx::query_as::<_, Order>("SELECT id, status, total_halalas FROM orders WHERE id = $1")
        .bind(id).fetch_optional(&db).await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
        .map(Json).ok_or(StatusCode::NOT_FOUND)
}
async fn create_order(State(db): State<PgPool>, Json(body): Json<NewOrder>) -> Result<(StatusCode, Json<Order>), StatusCode> {
    if body.total_halalas <= 0 { return Err(StatusCode::UNPROCESSABLE_ENTITY); }
    let o = sqlx::query_as::<_, Order>("INSERT INTO orders (id, customer_id, status, total_halalas) VALUES ('ord_' || substr(md5(random()::text), 1, 8), $1, 'pending', $2) RETURNING id, status, total_halalas")
        .bind(body.customer_id).bind(body.total_halalas).fetch_one(&db).await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    Ok((StatusCode::CREATED, Json(o)))
}
#[tokio::main]
async fn main() -> anyhow::Result<()> {
    tracing_subscriber::fmt().json().init();
    let db = PgPool::connect(&std::env::var("DATABASE_URL")?).await?;
    let app = Router::new()
        .route("/v1/orders", post(create_order))
        .route("/v1/orders/{id}", get(get_order))
        .layer(TraceLayer::new_for_http())
        .layer(TimeoutLayer::new(Duration::from_secs(10)))
        .with_state(db);
    let listener = tokio::net::TcpListener::bind("0.0.0.0:8080").await?;
    axum::serve(listener, app).with_graceful_shutdown(async { tokio::signal::ctrl_c().await.ok(); }).await?;
    Ok(())
}
```

## Actix Web equivalent
```rust
#[get("/v1/orders/{id}")]
async fn get_order(db: web::Data<PgPool>, id: web::Path<String>) -> actix_web::Result<impl Responder> {
    let o = sqlx::query_as::<_, Order>("SELECT id, status, total_halalas FROM orders WHERE id = $1")
        .bind(id.into_inner()).fetch_optional(db.get_ref()).await
        .map_err(actix_web::error::ErrorInternalServerError)?;
    o.map(web::Json).ok_or_else(|| actix_web::error::ErrorNotFound("Order not found"))
}
// HttpServer::new(move || App::new().app_data(web::Data::new(pool.clone())).service(get_order)).bind(("0.0.0.0", 8080))?.run().await
```

## Core moves
- Axum builds on tower: reuse any tower middleware (timeouts, rate limit, compression, CORS). Axum 0.8 paths use `{id}`, 0.7 used `:id`.
- `sqlx::query_as!` macros check SQL against the database at compile time (`cargo sqlx prepare` for offline CI).
- Define an `AppError` enum implementing `IntoResponse` to return problem+json instead of bare status codes.
- Validate input with the `validator` crate or newtypes (`struct Halalas(i64)` with checked constructors).
- Release builds: `cargo build --release`, `strip = true`, `lto = true` in `Cargo.toml` profile; use `cargo chef` for Docker layer caching.
- Choose Actix Web when you want its actor-style workers and mature ecosystem; Axum for tower integration and simplicity.

## Pitfalls
- Blocking work (bcrypt, image resize) on the async runtime; wrap in `tokio::task::spawn_blocking`.
- `.unwrap()` in handlers turns bad input into panics; map errors instead.
- Long compile times in CI without caching (`Swatinem/rust-cache`).

## Done when
- [ ] `cargo clippy -- -D warnings` and `cargo test` pass.
- [ ] Errors are typed and returned as JSON.
- [ ] Graceful shutdown and request timeouts are configured.
- [ ] Docker image is multi-stage and under 50 MB.
