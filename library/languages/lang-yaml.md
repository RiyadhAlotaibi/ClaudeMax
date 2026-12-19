---
id: lang-yaml
title: YAML
category: languages
tags: [yaml, config, kubernetes, github-actions, yq, yamllint]
summary: Write YAML configs that parse the way you expect: quoting rules, multi-line strings, anchors, yamllint checks and yq edits.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# YAML

**Use when:** editing CI workflows, Kubernetes manifests, Docker Compose, Ansible, OpenAPI or app config written in YAML.

## Quick start
```bash
pip install yamllint                         # (ask first)
yamllint -s .                                # strict: warnings fail too
yq '.services.web.image' compose.yaml        # read (mikefarah/yq v4)
yq -i '.services.web.image = "shop:1.4.2"' compose.yaml   # edit in place
python -c "import sys,yaml; yaml.safe_load(open(sys.argv[1]))" file.yaml   # parse check
```

## Snippet
```yaml
# .github/workflows/ci.yml
name: ci
on:
  push:
    branches: [main]
  pull_request:

x-node: &node                     # anchor reused below
  runs-on: ubuntu-latest
  timeout-minutes: 15

jobs:
  test:
    <<: *node                     # merge key (YAML 1.1 feature, supported by most tools)
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"      # quoted: stays a string
      - run: |
          npm ci
          npm test -- --reporter=dot
      - name: Summary
        run: >
          echo "folded lines
          join with spaces"
        env:
          COUNTRY: "NO"           # unquoted NO is false in YAML 1.1 parsers
          VERSION: "1.10"         # unquoted 1.10 becomes the number 1.1
```

## Core moves
- Indent with spaces only (2 is common); tabs are illegal.
- Quote strings that look like other types: `"yes"`, `"no"`, `"on"`, `"off"`, `"1.10"`, `"0755"`, `"12:30"`, version numbers and ZIP codes.
- `|` keeps newlines (scripts), `>` folds lines into one (long text); add `-` to strip the final newline (`|-`).
- Anchors `&name` and aliases `*name` remove duplication; `<<: *name` merges maps where supported.
- Lists: `- item` block style or `[a, b]` flow style; keep one style per file.
- Validate against a schema when one exists (JSON Schema via `yaml-language-server: $schema=...` comment, `kubeconform` for Kubernetes).

## Pitfalls
- The "Norway problem": YAML 1.1 parsers (PyYAML, many CI tools) read `NO`, `yes`, `on` as booleans.
- Leading zeros: `0755` may be octal; version `1.10` becomes `1.1`; quote them.
- A `:` followed by a space or a leading `#`, `@`, backtick or `*` in a plain value breaks parsing; quote it.
- Duplicate keys are silently overwritten by many parsers; yamllint catches them (`key-duplicates`).
- Never `yaml.load` untrusted input in Python; use `yaml.safe_load`.

## Done when
- [ ] `yamllint -s` passes.
- [ ] Ambiguous scalars (versions, yes/no, times, octal-looking numbers) are quoted.
- [ ] Schema validation passes where a schema exists.
- [ ] The consuming tool loads the file (CI dry run, `docker compose config`, `kubectl apply --dry-run=client`).
