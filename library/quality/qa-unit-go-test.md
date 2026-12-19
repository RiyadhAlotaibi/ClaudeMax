---
id: qa-unit-go-test
title: Go Testing with go test
category: quality
tags: [go, testing, table-driven, race]
summary: Write idiomatic table-driven Go tests with subtests, helpers, the race detector, fuzzing and benchmarks using only the standard library.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Go Testing with go test

**Use when:** Testing Go packages, CLIs or services.

## Quick start
```go
// price_test.go
package price

import "testing"

func TestWithVat(t *testing.T) {
	tests := []struct {
		name      string
		net, want int64 // halalas
	}{
		{"round", 10000, 11500},
		{"small", 999, 1149},
		{"zero", 0, 0},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			t.Parallel()
			if got := WithVat(tc.net); got != tc.want {
				t.Errorf("WithVat(%d) = %d, want %d", tc.net, got, tc.want)
			}
		})
	}
}
```
```bash
go test ./... -race -count=1 -cover
```

## Core moves
- Table-driven tests with `t.Run` subtests; run one: `go test -run 'TestWithVat/small' ./price`.
- Always run CI with `-race`; it catches data races the tests exercise.
- `t.Helper()` in assertion helpers so failures point at the caller; `t.Cleanup` for teardown.
- `t.TempDir()` for files and `t.Setenv` for env vars (cannot combine with `t.Parallel`).
- HTTP: `httptest.NewRecorder()` for handlers and `httptest.NewServer` for clients.
- Fuzzing built in: `func FuzzParse(f *testing.F)` then `go test -fuzz=FuzzParse -fuzztime=30s`.
- Benchmarks: `func BenchmarkX(b *testing.B)` with `for b.Loop()` (Go 1.24+), run `go test -bench=. -benchmem`.
- Golden files under `testdata/` with an `-update` flag for large expected outputs.

## Pitfalls
- Loop variable capture in parallel subtests before Go 1.22; on older versions copy `tc := tc`.
- Cached results hide flakiness; use `-count=1` when debugging.
- Using `time.Sleep` to wait for goroutines; use channels or `sync.WaitGroup`.
- Comparing structs with `==` that contain slices; use `reflect.DeepEqual` or go-cmp `cmp.Diff`.

## Done when
- [ ] `go test ./... -race -count=1` passes.
- [ ] Core parsing or validation code has a fuzz target.
- [ ] `go vet ./...` and `staticcheck ./...` are clean.
- [ ] Coverage profile is produced in CI (`-coverprofile=cover.out`).
