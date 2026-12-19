---
id: ops-gha-matrix-builds
title: Matrix builds across versions and operating systems
category: devops
tags: [github-actions, matrix, cross-platform, versions, include, exclude]
summary: Test one codebase on several OS and runtime versions in parallel with strategy.matrix, include, exclude and fail-fast.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Matrix builds across versions and operating systems

**Use when:** a library or tool must work on Windows, macOS and Linux, or on several runtime versions.

## Quick start
```yaml
jobs:
  test:
    name: ${{ matrix.os }} / node ${{ matrix.node }}
    runs-on: ${{ matrix.os }}
    strategy:
      fail-fast: false
      max-parallel: 6
      matrix:
        os: [ubuntu-latest, windows-latest, macos-latest]
        node: [20, 22]
        exclude:
          - { os: macos-latest, node: 20 }
        include:
          - { os: ubuntu-latest, node: 23, experimental: true }
    continue-on-error: ${{ matrix.experimental == true }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: "${{ matrix.node }}", cache: npm }
      - run: npm ci
      - run: npm test
```

## Core moves
- `fail-fast: false` so one red cell does not cancel the others; you see every failure at once.
- Test the oldest supported and the newest version, not every version in between.
- macOS minutes cost 10x and Windows 2x Linux minutes on private repos; keep them to the essential cells.
- `include` adds a one-off cell (nightly runtime, extra flag); `exclude` removes useless combinations.
- Mark experimental cells with `continue-on-error` so they report but do not block merges.
- Dynamic matrix: produce JSON in a job (`echo "m=$(cat m.json)" >> $GITHUB_OUTPUT`) and use `fromJSON(needs.setup.outputs.m)`.
- Required status checks must match the generated job names exactly; keep `name:` stable.

## Pitfalls
- Shell differences: Windows default shell is PowerShell; set `defaults: run: shell: bash` for portable scripts.
- Line endings: add `.gitattributes` with `* text=auto eol=lf` so snapshot tests match on Windows.
- A 3 x 4 x 2 matrix is 24 jobs; watch the bill and queue time.

## Done when
- [ ] Matrix covers each supported OS and the oldest and newest runtime.
- [ ] `fail-fast: false` is set and every cell reports.
- [ ] Branch protection requires the stable cells only.
- [ ] Scripts run under bash on all three OSes.
