---
id: lang-typescript
title: TypeScript
category: languages
tags: [typescript, types, tsc, strict, zod, frontend, backend]
summary: Ship strict, type-safe TypeScript with a tight tsconfig, discriminated unions, satisfies and runtime validation at the edges.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# TypeScript

**Use when:** a JavaScript project needs static types, or an existing TS codebase has type errors, `any` leaks or unsafe casts to clean up.

## Quick start
```bash
npm i -D typescript tsx @types/node    # (ask first) installs dev tools
npx tsc --init
npx tsc --noEmit          # type-check only
npx tsx src/main.ts       # run a file without a build step
```
Strict baseline for `tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2022", "module": "NodeNext", "moduleResolution": "NodeNext",
    "strict": true, "noUncheckedIndexedAccess": true, "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true, "verbatimModuleSyntax": true, "skipLibCheck": true
  }
}
```

## Snippet
```ts
import { z } from "zod";

const Order = z.object({ id: z.string(), total: z.number().nonnegative() });
type Order = z.infer<typeof Order>;

type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export function parseOrder(input: unknown): Result<Order> {
  const r = Order.safeParse(input);
  return r.success ? { ok: true, value: r.data } : { ok: false, error: r.error.message };
}

const theme = { bg: "#0F1311", accent: "#C8F58A" } satisfies Record<string, `#${string}`>;
```

## Core moves
- Model states as discriminated unions and switch on the tag; add `const _never: never = x` in `default` for exhaustiveness.
- Use `unknown` for untrusted input and narrow it; reserve `any` for nothing.
- `satisfies` checks a value against a type without widening it.
- Prefer string-literal unions (`"sm" | "md"`) over `enum`.
- Validate at the boundary (HTTP, env, JSON files) with zod or valibot; trust types inside.
- Use `import type` for type-only imports (required by `verbatimModuleSyntax`).
- Generics with constraints: `function pick<T, K extends keyof T>(o: T, k: K): T[K]`.

## Pitfalls
- Types vanish at runtime; a response typed as `User` can still be anything until validated.
- `as Foo` silences the compiler instead of proving anything; replace with a type guard.
- With `NodeNext`, relative imports need the `.js` extension even in `.ts` files.
- `arr[i]` is `T | undefined` under `noUncheckedIndexedAccess`; handle it, do not `!` it away.
- Node runs `.ts` natively only for erasable syntax (no `enum`, no parameter properties).

## Done when
- [ ] `npx tsc --noEmit` exits 0 with `strict` on.
- [ ] No new `any`, `as unknown as`, or non-null `!` in the diff.
- [ ] External data is parsed by a schema before use.
- [ ] Lint and tests pass.
