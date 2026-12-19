---
id: web-vue-nuxt
title: Vue and Nuxt in the house style
category: web-design
tags: [vue, nuxt, composition-api, ssr, useHead, i18n]
summary: Build Vue 3 or Nuxt sites with house tokens: global CSS, script setup components, useHead SEO, color mode cookie and RTL switch.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Vue and Nuxt in the house style

**Use when:** the team prefers Vue. Nuxt for SSR sites and stores; plain Vue + Vite for dashboards and widgets.

## Quick start
```bash
npm create nuxt@latest riyadh-nuxt   # (ask first)
cd riyadh-nuxt && npm run dev
```
Put `claudemax.css` in `assets/css/`.

## Snippet
```ts
// nuxt.config.ts
export default defineNuxtConfig({
  css: ['~/assets/css/claudemax.css'],
  app: { head: {
    htmlAttrs: { lang: 'en', dir: 'ltr', 'data-theme': 'shop' },
    link: [{ rel: 'preload', href: '/fonts/InstrumentSerif-Regular.woff2', as: 'font', type: 'font/woff2', crossorigin: '' }],
  } },
  routeRules: { '/**': { headers: { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin' } } },
});
```
```vue
<!-- composables/useTheme.ts logic inline for brevity: components/ThemeSwitch.vue -->
<script setup lang="ts">
const themes = ['shop', 'night', 'rose', 'emerald', 'royal-gold', 'noir'] as const;
const theme = useCookie<string>('cm-theme', { default: () => 'shop', maxAge: 60 * 60 * 24 * 365 });
const safe = computed(() => (themes as readonly string[]).includes(theme.value) ? theme.value : 'shop');
useHead({ htmlAttrs: { 'data-theme': safe } });     // SSR-rendered, no flash
</script>
<template>
  <label class="theme-switch">Theme
    <select v-model="theme"><option v-for="t in themes" :key="t" :value="t">{{ t }}</option></select>
  </label>
</template>
```
```vue
<!-- pages/index.vue -->
<script setup lang="ts">
useSeoMeta({ title: 'RiyadhShop', description: 'Considered pieces, delivered across Saudi Arabia.', ogImage: '/og.jpg' });
const { data: products } = await useFetch('/api/products', { query: { limit: 8 } });
</script>
<template>
  <section class="hero"><h1>Pieces made to <em>last</em></h1><NuxtLink class="btn" to="/shop">Shop now</NuxtLink></section>
  <ul class="card-grid" role="list"><li v-for="p in products" :key="p.id" class="pcard">{{ p.name }}</li></ul>
</template>
```

## Core moves
- `<script setup lang="ts">` + Composition API everywhere; composables in `composables/` auto-import.
- `useSeoMeta` per page; `useHead` for `htmlAttrs` like `lang`, `dir`, `data-theme`.
- Theme in a cookie read on the server, validated against a list, so SSR prints the right theme.
- Bilingual: `@nuxtjs/i18n` (ask first to install) with `strategy: 'prefix_except_default'` and `dir: 'rtl'` on the Arabic locale.
- Data with `useFetch`/`useAsyncData` so it is fetched once on the server and hydrated.
- Plain Vue: `npm create vue@latest` (ask first), import `claudemax.css` in `main.ts`.

## Pitfalls
- `v-html` with API or user content: XSS. Use text interpolation or sanitize.
- Accessing `window`/`localStorage` during SSR: guard with `import.meta.client` or `onMounted`.
- Hydration mismatches from dates and random values: format on the server or use `<ClientOnly>`.

## Done when
- [ ] `npm run build` passes; pages render with correct theme before JS loads.
- [ ] Each page sets title, description and OG image.
- [ ] Arabic locale renders `dir="rtl"`.
