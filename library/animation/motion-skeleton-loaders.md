---
id: motion-skeleton-loaders
title: Skeleton loaders
category: animation
tags: [skeleton, loading, shimmer, placeholder, perceived-performance]
summary: Show shimmering skeleton placeholders that match final layout, avoid layout shift and fade cleanly into content.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Skeleton loaders

**Use when:** content loads from an API (product grids, profiles, dashboards) and a spinner would
feel slow or cause layout shift.

## Quick start
```html
<article class="card" aria-busy="true">
  <div class="sk sk-img"></div>
  <div class="sk sk-line" style="width: 70%"></div>
  <div class="sk sk-line" style="width: 40%"></div>
</article>
```
```css
.sk {
  --sk-base: color-mix(in oklab, var(--cm-ink) 7%, var(--cm-surface));
  --sk-hi:   color-mix(in oklab, var(--cm-ink) 3%, var(--cm-surface));
  background: linear-gradient(90deg, var(--sk-base) 0 40%, var(--sk-hi) 50%, var(--sk-base) 60% 100%);
  background-size: 300% 100%;
  border-radius: 12px;
  animation: sk 1.4s ease-in-out infinite;
}
.sk-img  { aspect-ratio: 4 / 5; border-radius: var(--cm-radius, 20px); }
.sk-line { height: .9em; margin-top: .6em; }
@keyframes sk { from { background-position: 100% 0; } to { background-position: 0 0; } }
[dir="rtl"] .sk { animation-direction: reverse; }
.card .content { animation: fade-in 400ms var(--cm-ease) both; }
@keyframes fade-in { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .sk { animation: none; } }
```

## Core moves
- Skeleton boxes must match final dimensions (same aspect ratio, line heights) so CLS stays at 0.
- Shimmer direction follows reading direction: left to right for LTR, right to left for RTL.
- Show skeletons only if loading takes over 300 ms. Faster loads should swap directly to avoid a flash.
- Set `aria-busy="true"` on the container while loading and remove it when content arrives.
- Fade the real content in over 300 to 400 ms. Do not animate each skeleton out separately.
- React: render skeletons inside `<Suspense fallback={<GridSkeleton />}>`. Next.js: `loading.tsx` per route.
- For many skeletons, use one shared gradient via `background-attachment: fixed` so all shimmer in sync.

## Pitfalls
- Generic gray bars that do not match the layout cause a jump when content arrives. Mirror the real component.
- Fast pulsing (under 1 s) looks anxious. Use 1.2 to 1.6 s.
- Skeletons on content that failed to load stay forever. Replace with an error state and retry button.
- High-contrast skeletons on dark themes look like content. Keep the difference around 3 to 7 percent.

## Done when
- [ ] CLS is 0 when content replaces skeletons (check Lighthouse).
- [ ] Shimmer direction matches page direction.
- [ ] No skeleton flash for loads under 300 ms.
- [ ] Error state replaces skeletons on failure.
