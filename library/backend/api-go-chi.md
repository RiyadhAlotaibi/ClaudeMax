---
id: api-go-chi
title: Go with net/http and chi
category: backend
tags: [go, golang, chi, net-http, pgx]
summary: Build small, fast Go services with the standard net/http router or chi, middleware, pgx, context timeouts and graceful shutdown.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Go with net/http and chi

**Use when:** you want a single static binary, low memory, high concurrency and easy deploys for APIs, proxies or workers.

## Quick start
```bash
go mod init example.com/shop && go get github.com/go-chi/chi/v5 github.com/jackc/pgx/v5/pgxpool   # (ask first)
```
```go
package main

import (
	"context"; "encoding/json"; "errors"; "log/slog"; "net/http"; "os"; "os/signal"; "syscall"; "time"
	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

type Order struct { ID string `json:"id"`; Status string `json:"status"`; TotalHalalas int64 `json:"total_halalas"` }

func main() {
	log := slog.New(slog.NewJSONHandler(os.Stdout, nil))
	pool, err := pgxpool.New(context.Background(), os.Getenv("DATABASE_URL"))
	if err != nil { log.Error("db", "err", err); os.Exit(1) }

	r := chi.NewRouter()
	r.Use(middleware.RequestID, middleware.RealIP, middleware.Recoverer, middleware.Timeout(10*time.Second))
	r.Get("/healthz", func(w http.ResponseWriter, _ *http.Request) { w.Write([]byte("ok")) })
	r.Route("/v1/orders", func(r chi.Router) {
		r.Use(authMiddleware)
		r.Get("/{id}", func(w http.ResponseWriter, req *http.Request) {
			var o Order
			err := pool.QueryRow(req.Context(),
				`SELECT id, status, total_halalas FROM orders WHERE id=$1 AND customer_id=$2`,
				chi.URLParam(req, "id"), userID(req)).Scan(&o.ID, &o.Status, &o.TotalHalalas)
			if errors.Is(err, pgx.ErrNoRows) { problem(w, 404, "Order not found"); return }
			if err != nil { log.Error("query", "err", err); problem(w, 500, "Something went wrong"); return }
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(o)
		})
	})

	srv := &http.Server{Addr: ":8080", Handler: r, ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 15 * time.Second, WriteTimeout: 15 * time.Second, IdleTimeout: 60 * time.Second}
	go func() { if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) { log.Error("listen", "err", err) } }()
	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM); defer stop()
	<-ctx.Done()
	shutdown, cancel := context.WithTimeout(context.Background(), 20*time.Second); defer cancel()
	srv.Shutdown(shutdown); pool.Close()
}

func problem(w http.ResponseWriter, status int, title string) {
	w.Header().Set("Content-Type", "application/problem+json"); w.WriteHeader(status)
	json.NewEncoder(w).Encode(map[string]any{"title": title, "status": status})
}
```
```bash
go vet ./... && go test -race ./... && CGO_ENABLED=0 go build -ldflags="-s -w" -o bin/api .
```

## Core moves
- Go 1.22+ stdlib router supports methods and wildcards (`mux.HandleFunc("GET /v1/orders/{id}", h)` with `r.PathValue("id")`); chi adds groups and middleware ergonomics.
- Always set server timeouts; the zero-value `http.Server` has none and is open to slowloris.
- Pass `r.Context()` to every DB and HTTP call so cancelled requests stop work.
- `log/slog` JSON handler for structured logs; `sqlc` to generate type-safe queries from SQL.
- Tests with `httptest.NewRecorder()` and table-driven cases; run with `-race`.
- Distroless or scratch images: final image often under 20 MB.

## Pitfalls
- Ignoring returned errors (`_ =`) hides failures; `errcheck` and `staticcheck` catch it.
- Goroutines without cancellation leak; tie them to a context.
- Decoding JSON without `http.MaxBytesReader` lets clients send huge bodies.

## Done when
- [ ] `go vet`, `staticcheck` and `go test -race` pass.
- [ ] Server has read, write and idle timeouts and graceful shutdown.
- [ ] All queries take the request context.
- [ ] Binary builds statically and runs in a minimal container.
