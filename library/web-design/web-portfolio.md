---
id: web-portfolio
title: Portfolio site
category: web-design
tags: [portfolio, case-study, designer, developer, projects, grid]
summary: Build a portfolio with a project grid, case study pages and a clear hire-me path, using big serif type and calm motion.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Portfolio site

**Use when:** a designer, developer, studio or photographer needs to show selected work and win clients or jobs.

## Quick start
```html
<section class="intro">
  <h1>Riyadh designs <em>quiet</em> interfaces for loud brands.</h1>
  <a class="btn" href="mailto:hello@example.com">Start a project</a>
</section>
<ul class="work" role="list">
  <li class="work-item">
    <a href="/work/salla-store">
      <img src="/work/salla.avif" width="1200" height="900" alt="Salla store redesign, product grid on mobile" loading="lazy">
      <h2>Salla store redesign</h2><p>E-commerce, 2026, +38% conversion</p>
    </a>
  </li>
</ul>
```

## Snippet
```css
.work { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 420px), 1fr));
  gap: 48px 32px; padding: 0; }
.work-item img { border-radius: 20px; aspect-ratio: 4 / 3; object-fit: cover;
  transition: transform .6s var(--cm-ease); }
.work-item a { display: block; overflow: hidden; border-radius: 20px; }
.work-item a:hover img { transform: scale(1.03); }
.work-item h2 { font-family: "Instrument Serif", serif; font-weight: 400; font-size: 28px; margin-top: 16px; }
.work-item p { color: var(--cm-muted); font-size: 14px; }
```

## Case study template
1. Title + one line result ("Cut checkout time from 4 to 2 steps").
2. Role, team, timeline, tools in a 4 column meta row.
3. Problem (3 sentences), process (3 to 6 images with captions), outcome (numbers).
4. Next project link at the bottom so visitors keep browsing.

## Core moves
- Show 4 to 8 best projects, not everything. Quality over count.
- Each card states the outcome in numbers when possible.
- Use `view-transition-name` on the card image and case hero for a smooth page transition.
- One contact path everywhere: email button or a 3 field form.
- Include a short about block with a real photo; people hire people.
- Lazy load all images below the first row; preload the first card image only.

## Pitfalls
- Dribbble-only shots with no context: add problem and result per project.
- Heavy WebGL intro that delays content 3 seconds: skip or make it skippable.
- Low contrast grey captions on white: keep body text at 4.5:1 minimum.
- Broken links to old live projects: use archived screenshots instead.

## Done when
- [ ] Every project has a case page with problem, process and outcome.
- [ ] Contact action visible in header and footer.
- [ ] Images AVIF/WebP, lazy loaded, with descriptive alt text.
- [ ] Page passes keyboard navigation through every card.
