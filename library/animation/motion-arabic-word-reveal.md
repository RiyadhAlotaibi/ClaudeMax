---
id: motion-arabic-word-reveal
title: Arabic-safe word reveals
category: animation
tags: [arabic, rtl, text, reveal, kashida, splittext]
summary: Animate Arabic headlines word by word in RTL without breaking letter joining, shaping or diacritics.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Arabic-safe word reveals

**Use when:** an Arabic (or Persian, Urdu) headline needs a staggered entrance. Arabic letters
connect, so splitting into characters destroys the word shapes. Split by words only.

## Quick start
```html
<h1 class="ar-title" dir="rtl" lang="ar">متجرك الفاخر <em>يبدأ</em> من هنا</h1>
```
```js
function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute("aria-label", el.textContent.trim());
  el.innerHTML = words.map((w, i) =>
    `<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(" ");
}
document.fonts.ready.then(() => splitWords(document.querySelector(".ar-title")));
```
```css
.ar-title { font-family: "IBM Plex Sans Arabic", sans-serif; line-height: 1.5; }
.ar-title .w { display: inline-block; overflow: clip; padding-block: .15em; margin-block: -.15em; }
.ar-title .w > span {
  display: inline-block;
  animation: ar-rise 900ms cubic-bezier(.16,1,.3,1) calc(var(--i) * 80ms) both;
}
@keyframes ar-rise { from { transform: translateY(105%); opacity: 0; } }
```

## Core moves
- Use `textContent` and rebuild with words, keeping inner markup (like `<em>`) by walking text nodes if you need it.
- The DOM order stays logical. With `dir="rtl"`, word index 0 appears on the right, so the stagger reads right to left automatically.
- With GSAP SplitText use `type: "words"` only, never `"chars"`, and set `mask: "words"`.
- Add vertical padding to the clip wrapper. Arabic ascenders, dots and harakat (tashkeel) sit outside the Latin box and get clipped.
- Prefer `translateY` or opacity plus blur. Horizontal slides should come from the right (positive x) to match reading direction.
- For tatweel (kashida) effects, animate `letter-spacing` never: it breaks joining. Use a stretched font variant or a different headline.
- Mixed Arabic and English: wrap Latin runs in `<span dir="ltr">` before splitting so numbers and brand names keep their order.

## Pitfalls
- `split("")` or char splitting renders isolated letter forms (م ت ج ر instead of متجر). Never do it.
- `display: inline-block` on a single letter breaks shaping for the same reason. Only on whole words.
- Clipping with `overflow: hidden` and tight line height cuts the dots of ي and ج. Use line-height 1.5 or more and padding.
- Some fonts lack proper Arabic kerning at heavy weights. Test the exact weight you animate.

## Done when
- [ ] Every word renders with correct connected letter forms during and after the animation.
- [ ] Stagger visually flows right to left.
- [ ] Diacritics and dots are not clipped.
- [ ] Screen readers read the full sentence via `aria-label`.
