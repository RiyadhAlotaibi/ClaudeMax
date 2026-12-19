---
id: lang-deno
title: Deno
category: languages
tags: [deno, typescript, runtime, permissions, jsr, deno-deploy]
summary: Run secure TypeScript with Deno 2: granular permissions, built-in fmt/lint/test, JSR and npm packages, single-binary compile.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Deno

**Use when:** you want TypeScript with zero config, sandboxed scripts with explicit permissions, or deployment to Deno Deploy.

## Quick start
```bash
# (ask first) install
irm https://deno.land/install.ps1 | iex          # Windows PowerShell
curl -fsSL https://deno.land/install.sh | sh     # macOS / Linux
deno init app && cd app
deno run --allow-net=0.0.0.0:8000 main.ts
deno test --allow-read
deno fmt && deno lint && deno check main.ts
```

## Snippet
```ts
// main.ts
import { assertEquals } from "jsr:@std/assert";

export function slug(s: string): string {
  return s.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
}

Deno.test("slug keeps Arabic letters", () => {
  assertEquals(slug(" Riyadh Shop  "), "riyadh-shop");
  assertEquals(slug("متجر الرياض"), "متجر-الرياض");
});

if (import.meta.main) {
  Deno.serve({ port: 8000 }, (req) => {
    const name = new URL(req.url).searchParams.get("q") ?? "";
    return Response.json({ slug: slug(name) });
  });
}
```

## Core moves
- Grant the narrowest permission: `--allow-net=api.example.com`, `--allow-read=./data`, `--allow-env=PORT`.
- Put tasks and imports in `deno.json` (`"tasks": { "dev": "deno run --watch -N main.ts" }`), run with `deno task dev`.
- Import from JSR (`jsr:@std/path`) or npm (`npm:express@4`); `deno add jsr:@std/path` writes the import map.
- `deno compile --allow-net -o app main.ts` builds a single executable.
- `deno test --coverage=cov && deno coverage cov` for coverage.
- Deno 2 understands `package.json` and `node_modules`, so many Node projects run with `deno run -A`.

## Pitfalls
- `-A` grants everything and defeats the sandbox; use it only for trusted local tooling.
- Missing a flag gives `NotCapable` (or `PermissionDenied` on older versions); add the narrow flag, not `-A`.
- npm packages with native addons or postinstall scripts may need `--allow-scripts`.
- Commit `deno.lock`; without it remote versions can drift.

## Done when
- [ ] `deno fmt --check`, `deno lint` and `deno check` pass.
- [ ] `deno test` is green with only the permissions the code needs.
- [ ] Run command in README lists exact permission flags.
- [ ] `deno.lock` is committed.
