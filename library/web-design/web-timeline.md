---
id: web-timeline
title: Timeline
category: web-design
tags: [timeline, history, roadmap, changelog, steps, scroll-animation]
summary: Build a vertical timeline for history, roadmap or order tracking, with logical properties, alternating layout and scroll-driven reveal.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Timeline

**Use when:** showing events in order: company story, product roadmap, changelog, shipment tracking, process steps.

## Quick start
```html
<ol class="timeline" role="list">
  <li class="tl done"><time datetime="2025-03">March 2025</time><h3>RiyadhShop founded</h3><p>First 20 products online.</p></li>
  <li class="tl done"><time datetime="2026-01">January 2026</time><h3>10,000 orders</h3><p>Same-day delivery in Riyadh.</p></li>
  <li class="tl current" aria-current="step"><time datetime="2026-12">December 2026</time><h3>ClaudeMax launch</h3><p>Open-source skill pack.</p></li>
  <li class="tl"><time datetime="2027-06">June 2027</time><h3>GCC expansion</h3><p>Kuwait and UAE.</p></li>
</ol>
```

## Snippet
```css
.timeline { position: relative; max-width: 720px; margin-inline: auto; padding: 0; padding-inline-start: 40px; list-style: none; }
.timeline::before { content: ""; position: absolute; inset-block: 8px; inset-inline-start: 11px; width: 2px;
  background: linear-gradient(var(--cm-accent) var(--progress, 60%), var(--cm-line) 0); }
.tl { position: relative; padding-bottom: 40px; }
.tl::before { content: ""; position: absolute; inset-inline-start: -36px; top: 6px; width: 16px; height: 16px; border-radius: 999px;
  background: var(--cm-bg); border: 2px solid var(--cm-line); }
.tl.done::before { background: var(--cm-accent); border-color: var(--cm-accent); }
.tl.current::before { border-color: var(--cm-accent); box-shadow: 0 0 0 6px color-mix(in srgb, var(--cm-accent) 20%, transparent); }
.tl time { font-size: 12.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--cm-muted); }
.tl h3 { font-family: "Instrument Serif", serif; font-weight: 400; font-size: 28px; margin: 4px 0 6px; }
.tl p { color: var(--cm-muted); }
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .tl { animation: tl-in linear both; animation-timeline: view(); animation-range: entry 10% cover 30%; }
    @keyframes tl-in { from { opacity: 0; transform: translateY(24px); } }
  }
}
/* alternating layout on wide screens */
@media (min-width: 900px) {
  .timeline.alt { max-width: 1000px; padding-inline-start: 0; }
  .timeline.alt::before { inset-inline-start: calc(50% - 1px); }
  .timeline.alt .tl { width: 50%; padding-inline-end: 48px; text-align: end; }
  .timeline.alt .tl:nth-child(even) { margin-inline-start: 50%; padding-inline: 48px 0; text-align: start; }
  .timeline.alt .tl::before { inset-inline-start: auto; inset-inline-end: -8px; }
  .timeline.alt .tl:nth-child(even)::before { inset-inline-start: -8px; inset-inline-end: auto; }
}
```

## Core moves
- Ordered list (`ol`) because order matters; `time` elements with machine-readable `datetime`.
- Logical properties (`inset-inline-start`, `padding-inline-start`) so the rail flips in RTL automatically.
- States: done (filled dot), current (ring + `aria-current="step"`), upcoming (hollow).
- Set `--progress` from JS for order tracking (`el.style.setProperty('--progress', '66%')`).
- Scroll-driven reveal with `animation-timeline: view()` needs zero JS; it is skipped where unsupported.

## Pitfalls
- Using `left`/`right`: the rail sits on the wrong side in Arabic.
- Alternating layout on phones: always single column under 900 px.
- Animating every item with JS scroll listeners: use the CSS timeline or IntersectionObserver.

## Done when
- [ ] Renders correctly in LTR and RTL.
- [ ] Current step is announced to screen readers.
- [ ] Content visible with animations unsupported or disabled.
