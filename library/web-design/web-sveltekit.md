---
id: web-sveltekit
title: SvelteKit in the house style
category: web-design
tags: [sveltekit, svelte, runes, ssr, form-actions, load]
summary: Build a SvelteKit app with Svelte 5 runes, house tokens in the root layout, load functions, progressive form actions and theme hooks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SvelteKit in the house style

**Use when:** an app or site wants small bundles, SSR, file routing and forms that work without JS, with a simple component model.

## Quick start
```bash
npx sv create riyadh-app     # choose: SvelteKit minimal, TypeScript   (ask first)
cd riyadh-app && npm install && npm run dev   # (ask first)
```
Put `claudemax.css` in `src/lib/styles/`.

## Snippet
```html
<!-- src/app.html -->
<!doctype html>
<html lang="%lang%" dir="%dir%" data-theme="%theme%">
  <head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />%sveltekit.head%</head>
  <body data-sveltekit-preload-data="hover"><div style="display: contents">%sveltekit.body%</div></body>
</html>
```
```ts
// src/hooks.server.ts : theme and language from cookies, no flash
import type { Handle } from '@sveltejs/kit';
const THEMES = new Set(['shop', 'night', 'gold', 'royal-gold', 'rose', 'emerald', 'mint', 'grape', 'soft-dark', 'noir']);
export const handle: Handle = async ({ event, resolve }) => {
  const t = event.cookies.get('cm-theme') ?? 'shop', theme = THEMES.has(t) ? t : 'shop';
  const lang = event.url.pathname.startsWith('/ar') ? 'ar' : 'en';
  return resolve(event, { transformPageChunk: ({ html }) =>
    html.replace('%theme%', theme).replace('%lang%', lang).replace('%dir%', lang === 'ar' ? 'rtl' : 'ltr') });
};
```
```svelte
<!-- src/routes/contact/+page.svelte -->
<script lang="ts">
  import { enhance } from '$app/forms';
  let { form } = $props();
  let sending = $state(false);
</script>
<form method="POST" use:enhance={() => { sending = true; return async ({ update }) => { await update(); sending = false; }; }}>
  <label>Email<input name="email" type="email" required value={form?.email ?? ''} /></label>
  {#if form?.error}<p class="field-err" role="alert">{form.error}</p>{/if}
  <button class="btn" disabled={sending}>{sending ? 'Sending...' : 'Send'}</button>
</form>
```
```ts
// src/routes/contact/+page.server.ts
import { fail } from '@sveltejs/kit';
export const actions = { default: async ({ request }) => {
  const email = String((await request.formData()).get('email') ?? '');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail(400, { email, error: 'Enter a valid email.' });
  return { success: true };
} };
```

## Core moves
- Import `claudemax.css` once in `src/routes/+layout.svelte`.
- Svelte 5 runes: `$state`, `$derived`, `$props`, `$effect`. Keep `$effect` for DOM side effects only.
- Form actions + `use:enhance` = works without JS, upgrades to fetch with JS.
- Theme and language set server side in `hooks.server.ts` with an allowlist, so there is no flash and no injection.
- `+page.server.ts` `load` for secrets and DB; `+page.ts` load for public fetches.
- `adapter-node`, `adapter-static` or `adapter-cloudflare` depending on hosting.

## Pitfalls
- Writing cookie values straight into HTML: always validate against an allowlist as above.
- `{@html}` with user content: XSS. Render as text or sanitize.
- Using `$effect` to derive values: use `$derived`.

## Done when
- [ ] `npm run check` and `npm run build` pass.
- [ ] Forms work with JS disabled.
- [ ] Theme persists via cookie with no flash.
