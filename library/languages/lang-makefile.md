---
id: lang-makefile
title: Makefile
category: languages
tags: [make, gnu-make, build, automation, tasks]
summary: Write GNU Make files that build incrementally and run project tasks: pattern rules, automatic variables, .PHONY, help targets.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Makefile

**Use when:** a project needs a simple task runner (`make test`, `make deploy`) or file-based incremental builds for C, docs, assets or data pipelines.

## Quick start
```bash
make --version          # GNU Make 4.x expected (macOS ships 3.81; brew install make gives gmake)
make                    # first target (set to help below)
make -n build           # dry run: print commands only
make -j"$(nproc)" all   # parallel build
make -B target          # force rebuild
```

## Snippet
```make
# Makefile
SHELL := bash
.SHELLFLAGS := -eu -o pipefail -c
.DELETE_ON_ERROR:
.DEFAULT_GOAL := help
MAKEFLAGS += --warn-undefined-variables --no-builtin-rules

CC      ?= cc
CFLAGS  ?= -O2 -Wall -Wextra
SRC     := $(wildcard src/*.c)
OBJ     := $(SRC:src/%.c=build/%.o)
BIN     := build/app

.PHONY: help all test clean fmt

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk -F':.*?## ' '{printf "  %-10s %s\n", $$1, $$2}'

all: $(BIN) ## Build the app

$(BIN): $(OBJ)
	$(CC) $(CFLAGS) -o $@ $^

build/%.o: src/%.c | build
	$(CC) $(CFLAGS) -MMD -MP -c $< -o $@

build:
	mkdir -p $@

test: all ## Run tests
	./$(BIN) --self-test

fmt: ## Format sources
	clang-format -i $(SRC)

clean: ## Remove build output
	rm -rf build

-include $(OBJ:.o=.d)
```

## Core moves
- Recipe lines start with a real tab character (or set `.RECIPEPREFIX`).
- Automatic variables: `$@` target, `$<` first prerequisite, `$^` all prerequisites, `$*` stem.
- `:=` expands once (use by default), `=` expands lazily each use, `?=` sets only if unset.
- Mark task targets `.PHONY` so a file named `test` never blocks them.
- Order-only prerequisites (`| build`) create directories without forcing rebuilds.
- `-MMD -MP` plus `-include *.d` tracks header dependencies automatically.
- A `help` target that greps `## ` comments makes the Makefile self-documenting.

## Pitfalls
- Spaces instead of a tab give `missing separator`; configure the editor for Makefiles.
- Each recipe line runs in a new shell, so `cd dir` does not persist; use `cd dir && cmd` or `.ONESHELL:`.
- `$` in shell code must be doubled (`$$1`, `$$HOME`).
- Without `.DELETE_ON_ERROR`, a failed command leaves a half-written target that looks up to date.
- macOS default make is 3.81 and lacks some features; require GNU Make 4 or use `gmake`.

## Done when
- [ ] `make help` lists every public target.
- [ ] A second `make all` does nothing ("Nothing to be done").
- [ ] `make -j` builds correctly (no missing dependencies).
- [ ] `make clean all` works from a fresh clone.
