---
id: motion-luxury-timing
title: Animation timing for a luxury feel
category: animation
tags: [timing, duration, delay, luxury, rhythm, tokens]
summary: Use duration, delay and stagger tokens that make interfaces feel calm and premium instead of rushed or sluggish.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Animation timing for a luxury feel

**Use when:** the motion works but feels cheap: too fast and twitchy, too slow and sluggish, or
everything moving at once. Luxury is restraint, long tails and clear order.

## Quick start: timing tokens
```css
:root {
  --t-instant: 90ms;    /* press feedback */
  --t-fast:    180ms;   /* hover color, small toggles */
  --t-base:    320ms;   /* buttons, chips, dropdowns */
  --t-slow:    560ms;   /* panels, modals, cards entering */
  --t-luxe:    900ms;   /* hero text, signature images */
  --t-epic:    1400ms;  /* one hero moment per page, clip-path reveals */
  --stagger:   60ms;
  --ease-luxe: cubic-bezier(.16,1,.3,1);
}
```

## Core moves
- Scale duration with distance and size: small element short, full-screen surface long. A 40 px move needs about 250 ms, a 600 px move about 700 ms.
- Luxury hero text: 900 to 1200 ms with expo out, words staggered 40 to 80 ms. The long ease tail is what reads as expensive.
- Sequence, do not dump: background first, then headline, then supporting text 150 to 250 ms later, then CTA.
- Delays inside a sequence: 80 to 200 ms between groups. Over 400 ms of nothing feels broken.
- Exits are about 60 to 75 percent of the enter time and use ease-in.
- Total time to interactive content: under 1.2 s on landing pages. The CTA must be clickable before decorations finish.
- One hero moment per page. Everything else should be quieter (opacity plus a 12 to 24 px rise).
- Mobile: shorten durations by about 20 percent, screens are smaller and distances shorter.
- Video and Remotion at 30 fps: 0.9 s equals 27 frames, staggers of 2 frames read as 66 ms.

## Pitfalls
- Same duration for everything flattens hierarchy. Use the token scale.
- Slow hover (over 400 ms) makes the UI feel laggy. Luxury durations are for entrances, never for direct feedback.
- Bounce and overshoot on text undermine the premium tone. Keep them for playful brands.
- Animating every section on scroll turns the page into a slideshow. Animate key moments, let body content just be there.

## Recipe: hero rhythm (ms from start)
```text
0     background fades in (600, linear)
150   image clip-path reveal (1400, ease-luxe)
300   headline words rise (900, ease-luxe, stagger 60)
700   subtitle fades up (700)
850   CTA scales from .96 (560, ease-luxe)
1100  nav and badges fade in (400)
```

## Done when
- [ ] All durations come from the token scale.
- [ ] Direct feedback (hover, press) under 200 ms.
- [ ] Primary CTA interactive within 1.2 s.
- [ ] Only one signature hero moment per page.
