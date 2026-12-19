---
id: web-faq-accordion
title: FAQ accordion
category: web-design
tags: [faq, accordion, details, summary, schema, disclosure]
summary: Build a FAQ accordion on native details and summary with smooth height animation, exclusive open via name, and FAQPage JSON-LD.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# FAQ accordion

**Use when:** answering common questions on product, pricing, checkout or help pages without making the page long.

## Quick start
```html
<section class="faq">
  <h2>Questions, <em>answered</em></h2>
  <details name="faq" open>
    <summary>How long does delivery take?</summary>
    <div class="ans"><p>1 to 3 working days in Riyadh, 3 to 5 days elsewhere in Saudi Arabia.</p></div>
  </details>
  <details name="faq">
    <summary>Can I return an item?</summary>
    <div class="ans"><p>Yes, within 14 days, unused and with tags.</p></div>
  </details>
</section>
```

## Snippet
```css
.faq { max-width: 760px; margin-inline: auto; }
.faq details { border-bottom: 1px solid var(--cm-line); }
.faq summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 16px;
  padding: 22px 4px; font-size: 18px; font-weight: 500; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary::after { content: ""; flex: none; width: 28px; height: 28px; border-radius: 999px; background: var(--cm-surface)
  url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23141414' stroke-width='2'%3E%3Cpath d='M12 5v14M5 12h14'/%3E%3C/svg%3E") center/14px no-repeat;
  transition: transform .35s var(--cm-ease); }
.faq details[open] summary::after { transform: rotate(45deg); }
.ans { padding: 0 4px 22px; color: var(--cm-muted); line-height: 1.7; }
/* smooth open/close in supporting browsers */
.faq details::details-content { block-size: 0; overflow: hidden;
  transition: block-size .4s var(--cm-ease), content-visibility .4s allow-discrete; }
.faq details[open]::details-content { block-size: auto; }
:root { interpolate-size: allow-keywords; }
```
```html
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
 {"@type":"Question","name":"How long does delivery take?",
  "acceptedAnswer":{"@type":"Answer","text":"1 to 3 working days in Riyadh, 3 to 5 days elsewhere in Saudi Arabia."}}]}
</script>
```

## Core moves
- Native `details`/`summary`: keyboard, screen reader and find-in-page support without JS.
- `name="faq"` on each `details` makes them exclusive (one open at a time) in modern browsers.
- `::details-content` + `interpolate-size` animate height; older browsers simply snap open.
- 5 to 10 questions, ordered by how often they are asked; first one open.
- Answers short and specific: numbers, days, amounts.
- Link to the full help center at the end.

## Pitfalls
- Building accordions from `div`s with click handlers: loses accessibility. Use `details`.
- Hiding critical info (price, fees) only inside an accordion.
- JSON-LD text not matching the visible answer: keep them identical.

## Done when
- [ ] Each question toggles with Enter and Space.
- [ ] FAQPage JSON-LD validates.
- [ ] Icon rotation and height animation stop under reduced motion.
