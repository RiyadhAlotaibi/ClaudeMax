---
id: web-landing-page
title: Landing page
category: web-design
tags: [landing, conversion, hero, cta, sections, marketing]
summary: Build a one-goal landing page in the house style with hero, proof, benefits, objections and a single repeated call to action.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Landing page

**Use when:** a campaign, product launch or waitlist needs one page that drives one action (sign up, buy, book).

## Quick start
```html
<html lang="en" data-theme="shop">
<head>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <link rel="stylesheet" href="claudemax.css">
</head>
<body>
  <header class="nav">...</header>
  <main>
    <section class="hero" id="top">
      <p class="eyebrow">New collection</p>
      <h1>Crafted for <em>everyday</em> luxury</h1>
      <p class="lead">One sentence that names the outcome, not the feature.</p>
      <a class="btn" href="#signup">Get early access</a>
    </section>
    <section class="logos" aria-label="Trusted by">...</section>
    <section class="benefits">3 cards, outcome first</section>
    <section class="proof">testimonials + one number</section>
    <section class="faq">objections answered</section>
    <section class="cta" id="signup">repeat the same CTA</section>
  </main>
</body>
</html>
```

## Snippet
```css
.hero { padding-block: clamp(72px, 12vw, 160px); text-align: center; }
.hero h1 { font-family: "Instrument Serif", serif; font-weight: 400;
  font-size: clamp(44px, 7vw, 96px); line-height: 1; letter-spacing: -.02em; }
.hero h1 em { font-style: italic; color: var(--cm-accent); }
.eyebrow { font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--cm-muted); }
.lead { max-width: 56ch; margin: 20px auto 32px; color: var(--cm-muted); font-size: 18px; }
.btn { display: inline-flex; height: 52px; padding: 0 28px; align-items: center;
  border-radius: 999px; background: var(--cm-ink); color: var(--cm-bg);
  transition: transform .25s var(--cm-ease), box-shadow .25s var(--cm-ease); }
.btn:hover { transform: translateY(-2px); box-shadow: var(--cm-shadow); }
```

## Core moves
- One goal per page. Every CTA uses the same verb and points to the same anchor or form.
- Section order that converts: hero, logos, benefits, how it works, proof, pricing or offer, FAQ, final CTA.
- Headline is 4 to 9 words with one italic serif accent word; subline is under 25 words.
- Remove the main nav or reduce it to logo + CTA so visitors cannot wander off.
- Put a number in the proof section ("4,800 orders shipped") instead of adjectives.
- Keep hero LCP under 2.5 s: preload the hero image or skip it and use type plus `--cm-grad`.
- Track the CTA with a data attribute: `data-track="cta-hero"`.

## Pitfalls
- Three different CTAs ("Learn more", "Sign up", "Contact"): pick one primary, demote the rest to links.
- Carousel hero: users see slide one only. Use a static hero.
- Long form at the top: ask for email only, collect the rest after signup.
- Stock photo of a handshake: show the product, the result or nothing.

## Done when
- [ ] One primary CTA, repeated at least in hero and final section.
- [ ] Lighthouse mobile Performance 90+ and LCP under 2.5 s.
- [ ] Page reads well with images off (headline + lead + CTA carry the message).
- [ ] Works in `dir="rtl"` with no broken spacing.
- [ ] Open Graph image and title set for sharing.
