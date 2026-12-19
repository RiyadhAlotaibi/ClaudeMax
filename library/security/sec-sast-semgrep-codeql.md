---
id: sec-sast-semgrep-codeql
title: SAST with Semgrep and CodeQL
category: security
tags: [sast, semgrep, codeql, ci]
summary: Run Semgrep and CodeQL static analysis on every pull request, write custom rules for your own bug patterns, and triage findings.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SAST with Semgrep and CodeQL

**Use when:** Adding static security analysis to a repo, or turning a bug you found once into a rule that catches it everywhere.

## Quick start
```bash
semgrep scan --config p/default --config p/owasp-top-ten --error --metrics=off
semgrep scan --config p/secrets --sarif -o semgrep.sarif
```
```yaml
# .github/workflows/codeql.yml (core part)
- uses: github/codeql-action/init@v3
  with: { languages: javascript-typescript, queries: security-extended }
- uses: github/codeql-action/analyze@v3
```

## Core moves
- Semgrep is fast (seconds) and easy to extend; CodeQL does deep dataflow across files. Use Semgrep on every commit and CodeQL on PRs and nightly.
- Start with `p/default`, then add language packs: `p/javascript`, `p/python`, `p/csharp`, `p/php`, `p/golang`.
- Scan only changed code in PRs: `semgrep ci` with `SEMGREP_BASELINE_REF=origin/main`.
- Upload SARIF to GitHub code scanning so findings show inline on PRs.
- Write a custom rule for every real bug you fix (see snippet) and keep rules in `.semgrep/`.
- Mark false positives in code with `// nosemgrep: rule-id` plus a reason, and review those comments.
- For compiled languages CodeQL needs a build: use `build-mode: none` for C# and Java where supported, or autobuild.

## Pitfalls
- Turning on every rule at once floods the team; start with high-confidence rules and grow.
- Blocking merges on Medium findings from day one; block on High, report the rest.
- Ignoring findings in tests and scripts; credentials and command injection there still matter.
- Running CodeQL with the default suite only; `security-extended` finds more.

## Snippet
```yaml
# .semgrep/no-raw-sql.yml
rules:
  - id: no-template-sql
    languages: [javascript, typescript]
    severity: ERROR
    message: Use bound parameters, not template strings, in SQL
    pattern: $DB.query(`...${$X}...`)
```

## Done when
- [ ] Semgrep and CodeQL run on every PR and show results inline.
- [ ] High-severity findings block merge.
- [ ] At least one custom rule encodes a project-specific bug.
- [ ] Every `nosemgrep` has a written reason.
