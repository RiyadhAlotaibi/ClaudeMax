---
id: web-hero
title: Hero section
category: web-design
tags: [hero, headline, above-the-fold, gradient, serif, animation]
summary: Compose hero sections in the house style: serif headline with italic accent, gradient glow, pill CTAs and a staggered entrance animation.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Hero section

**Use when:** building the first screen of any page. It must say what this is, for whom, and what to do next, in under 5 seconds.

## Quick start
```html
<section class="hero">
  <span class="pill-badge"><b>New</b> ClaudeMax 1.0 is out</span>
  <h1 class="reveal">Build <em>beautiful</em> things, faster</h1>
  <p class="lead reveal">A short line that names the result for the visitor.</p>
  <div class="cta reveal"><a class="btn" href="/start">Get started</a><a class="btn ghost" href="/demo">Watch demo</a></div>
</section>
```

## Snippet
```css
.hero { position: relative; isolation: isolate; text-align: center; padding: clamp(96px, 14vw, 200px) 24px clamp(64px, 10vw, 140px); }
.hero::before { content: ""; position: absolute; inset: -20% 10% auto; height: 70%; z-index: -1;
  background: var(--cm-grad); filter: blur(90px); opacity: .35; border-radius: 50%; }
.hero h1 { font-family: "Instrument Serif", serif; font-weight: 400; font-size: clamp(48px, 8vw, 112px);
  line-height: .98; letter-spacing: -.025em; max-width: 14ch; margin-inline: auto; text-wrap: balance; }
.hero h1 em { font-style: italic; color: var(--cm-accent); }
.lead { font-size: clamp(17px, 2vw, 20px); color: var(--cm-muted); max-width: 52ch; margin: 24px auto 36px; text-wrap: pretty; }
.cta { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.pill-badge { display: inline-flex; gap: 8px; align-items: center; padding: 6px 14px 6px 6px; border-radius: 999px;
  border: 1px solid var(--cm-line); background: var(--cm-bg); font-size: 13px; margin-bottom: 28px; }
.pill-badge b { background: var(--cm-ink); color: var(--cm-bg); border-radius: 999px; padding: 2px 10px; font-weight: 600; }
@media (prefers-reduced-motion: no-preference) {
  .reveal { animation: rise .9s var(--cm-ease) both; }
  .reveal:nth-child(3) { animation-delay: .08s; } .reveal:nth-child(4) { animation-delay: .16s; }
  @keyframes rise { from { opacity: 0; transform: translateY(18px); filter: blur(6px); } }
}
```

## Variations
- Split hero: text left, product image right (`grid-template-columns: 1.1fr 1fr`), image `border-radius: 28px`.
- Editorial hero: full bleed photo with text in a bottom corner card `background: var(--cm-bg); border-radius: 24px`.
- Night hero: `data-theme="night"` with lime `#C8F58A` accent on `#0F1311` and green glow.
- Video hero: `<video autoplay muted loop playsinline poster="hero.avif">`, under 2 MB, pause button visible.

## Core moves
- One `h1` per page, 4 to 9 words, one italic accent word.
- `text-wrap: balance` on headings to avoid one-word last lines.
- Max 2 CTAs: filled primary pill and ghost secondary pill.
- Animate `opacity`, `transform`, `filter` only; total entrance under 1 s.
- If the hero has an image, it is the LCP: add `fetchpriority="high"` and no `loading="lazy"`.

## Pitfalls
- `100vh` on mobile hides content under browser bars: use `100svh` or padding-based height.
- Headline animated letter by letter so screen readers read garbage: animate the block, or add `aria-label` on the heading.
- Gradient glow that tanks contrast of the text: keep it behind and at 30 to 40% opacity.

## Done when
- [ ] Hero message readable in 5 seconds on a 360 px phone.
- [ ] Contrast 4.5:1 for lead text, 3:1 for large headline.
- [ ] No layout shift during the entrance animation.
- [ ] Respects `prefers-reduced-motion`.
