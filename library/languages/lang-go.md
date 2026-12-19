---
id: lang-go
title: Go
category: languages
tags: [go, golang, concurrency, goroutines, modules, cli, http]
summary: Ship Go services and CLIs with modules, goroutines, context, table-driven tests, go vet and static single-binary builds.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Go

**Use when:** building HTTP APIs, CLIs, DevOps tools or concurrent workers that must compile to
one static binary and run anywhere.

## Quick start
```bash
winget install GoLang.Go                   # (ask first)
go mod init github.com/riyadh/shop
go run . && go test ./... && go vet ./...
GOOS=linux GOARCH=amd64 CGO_ENABLED=0 go build -ldflags="-s -w" -o shop
```
```go
package main

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"time"
)

type Product struct {
	Name  string  `json:"name"`
	Price float64 `json:"price"`
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /products/{id}", func(w http.ResponseWriter, r *http.Request) {
		ctx, cancel := context.WithTimeout(r.Context(), 2*time.Second)
		defer cancel()
		_ = ctx
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(Product{Name: r.PathValue("id"), Price: 99})
	})
	srv := &http.Server{Addr: ":8080", Handler: mux, ReadHeaderTimeout: 5 * time.Second}
	log.Fatal(srv.ListenAndServe())
}
```

## Core moves
- Handle every error explicitly: `if err != nil { return fmt.Errorf("load products: %w", err) }`.
- Pass `context.Context` as the first parameter to anything that does I/O.
- Goroutines plus channels, or `golang.org/x/sync/errgroup` for "run N things, fail on first error".
- Go 1.22+ `http.ServeMux` supports methods and path params; no router needed for simple APIs.
- Table-driven tests with `t.Run(tc.name, ...)`; run `go test -race ./...` in CI.
- Lint with `golangci-lint run`; format is not optional (`gofmt -w .`).
- Keep packages small and named by what they provide (`store`, `payment`), not `utils`.

## Pitfalls
- Goroutine leaks: every goroutine needs a way to exit (context cancel or closed channel).
- Loop variable capture was fixed in Go 1.22; older `go.mod` versions still share the variable.
- Nil map writes panic; initialize with `make(map[string]int)`.
- A nil pointer stored in an interface is not `== nil`; return a literal `nil` error.
- Default `http.Client` has no timeout; set `Timeout: 10 * time.Second`.

## Done when
- [ ] `go vet ./...`, `golangci-lint run` and `go test -race ./...` pass.
- [ ] All errors wrapped with context using `%w`.
- [ ] Servers and clients have explicit timeouts.
- [ ] Static binary builds for the target OS/arch.
