---
id: motion-text-reveal-split
title: SplitText style text reveals
category: animation
tags: [gsap, splittext, text, reveal, headline, mask]
summary: Reveal headlines by line, word or character with GSAP SplitText masks while keeping text accessible and responsive.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SplitText style text reveals

**Use when:** a Latin headline should rise line by line or word by word from behind a mask, the
signature move of premium landing pages. For Arabic see motion-arabic-word-reveal.

## Quick start
```js
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(SplitText);

document.fonts.ready.then(() => {
  SplitText.create(".hero-title", {
    type: "lines, words",
    mask: "lines",          // wraps each line in an overflow-clip container
    autoSplit: true,        // re-splits on resize and font load
    onSplit(self) {
      return gsap.from(self.words, {
        yPercent: 110, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.045,
      });
    },
  });
});
```

## Core moves
- Lines with a mask give the classic editorial reveal. Words give a lighter feel. Characters only for short display words (under 12 letters).
- Return the tween from `onSplit` so SplitText can revert and replay it on re-split.
- SplitText adds `aria-label` on the parent and `aria-hidden` on pieces by default, so screen readers read the sentence once.
- Italic accent word (house style): wrap it in `<em>` before splitting and give it a slower `duration: 1.3` and gold gradient.
- CSS-only fallback: wrap words server side as `<span class="w"><span style="--i:3">word</span></span>` and animate with keyframes plus `calc(var(--i) * 45ms)` delays.
- Scroll trigger it: add `scrollTrigger: { trigger: self.elements[0], start: "top 85%" }` inside the returned tween.
- Revert when done if the text must reflow later: `split.revert()`.

## Pitfalls
- Splitting before fonts load produces wrong line breaks. Always wait for `document.fonts.ready` or use `autoSplit`.
- Character splitting breaks ligatures, kerning and emoji. Never split by chars for Arabic, Urdu, Persian or Hindi.
- Gradient text (`background-clip: text`) on the parent disappears after splitting. Apply the gradient to each word, or use `mask` instead.
- `text-wrap: balance` changes after split. Split after the browser has laid out the balanced text.

## Done when
- [ ] Reveal starts only after fonts are ready.
- [ ] Screen readers announce the full sentence once.
- [ ] Resize re-splits without stuck or doubled words.
- [ ] Reduced motion shows the text instantly.
