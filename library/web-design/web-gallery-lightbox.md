---
id: web-gallery-lightbox
title: Image gallery with lightbox
category: web-design
tags: [gallery, lightbox, images, dialog, swipe, keyboard]
summary: Build a responsive image gallery with a native dialog lightbox, arrow key and swipe navigation, preloading and captions.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Image gallery with lightbox

**Use when:** product photos, portfolio shots, property images or event photos need a grid plus a full-screen viewer.

## Quick start
```html
<ul class="gallery" role="list">
  <li><a href="/g/1-full.avif" data-caption="Front view"><img src="/g/1-thumb.avif" width="600" height="450" alt="Villa front view" loading="lazy"></a></li>
  <li><a href="/g/2-full.avif" data-caption="Living room"><img src="/g/2-thumb.avif" width="600" height="450" alt="Living room with skylight" loading="lazy"></a></li>
</ul>
<dialog class="lightbox" id="lb" aria-label="Image viewer">
  <img alt=""><p class="lb-cap"></p>
  <button class="lb-btn prev" aria-label="Previous image">&lsaquo;</button>
  <button class="lb-btn next" aria-label="Next image">&rsaquo;</button>
  <button class="lb-btn close" aria-label="Close viewer">&times;</button>
  <p class="lb-count" aria-live="polite"></p>
</dialog>
```

## Snippet
```js
const links = [...document.querySelectorAll('.gallery a')], lb = document.getElementById('lb'), img = lb.querySelector('img');
let i = 0;
const show = n => {
  i = (n + links.length) % links.length; const a = links[i];
  img.src = a.href; img.alt = a.querySelector('img').alt;
  lb.querySelector('.lb-cap').textContent = a.dataset.caption || '';
  lb.querySelector('.lb-count').textContent = `${i + 1} / ${links.length}`;
  [i + 1, i - 1].forEach(k => { new Image().src = links[(k + links.length) % links.length].href; });   // preload neighbours
};
links.forEach((a, n) => a.addEventListener('click', e => { e.preventDefault(); show(n); lb.showModal(); lb._from = a; }));
const rtl = () => document.dir === 'rtl';
lb.querySelector('.prev').onclick = () => show(i - 1);
lb.querySelector('.next').onclick = () => show(i + 1);
lb.querySelector('.close').onclick = () => lb.close();
lb.addEventListener('close', () => lb._from?.focus());
lb.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') show(i + (rtl() ? -1 : 1));
  if (e.key === 'ArrowLeft') show(i + (rtl() ? 1 : -1));
});
let x0 = null;
lb.addEventListener('pointerdown', e => x0 = e.clientX);
lb.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null;
  if (Math.abs(dx) > 50) show(i + ((dx < 0) !== rtl() ? 1 : -1)); });
```
```css
.gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr)); gap: 12px; padding: 0; }
.gallery img { aspect-ratio: 4/3; object-fit: cover; border-radius: 16px; transition: transform .5s var(--cm-ease), filter .3s; }
.gallery a:hover img { transform: scale(1.02); filter: brightness(1.05); }
.lightbox { width: 100vw; height: 100dvh; max-width: none; max-height: none; margin: 0; padding: 0; border: 0;
  background: rgba(10,10,10,.94); color: #fff; place-items: center; }
.lightbox[open] { display: grid; animation: fade .3s ease; }
.lightbox img { max-width: 92vw; max-height: 82dvh; object-fit: contain; border-radius: 12px; touch-action: pan-y; }
.lb-btn { position: absolute; width: 48px; height: 48px; border-radius: 999px; border: 0; background: rgba(255,255,255,.12); color: #fff; font-size: 26px; }
.prev { inset-inline-start: 16px; top: 50%; } .next { inset-inline-end: 16px; top: 50%; } .close { top: 16px; inset-inline-end: 16px; }
[dir=rtl] .prev, [dir=rtl] .next { transform: scaleX(-1); }
.lb-cap, .lb-count { position: absolute; bottom: 16px; font-size: 14px; opacity: .8; } .lb-count { inset-inline-end: 24px; }
@keyframes fade { from { opacity: 0; } }
```

## Core moves
- Links point to the full image so the gallery works without JS.
- Thumbs around 600 px wide, full images 1600 to 2400 px, both AVIF with WebP fallback via `<picture>` if needed.
- `dialog` gives focus trap and Esc; return focus to the clicked thumb.
- Arrow keys and swipe direction flip in RTL.
- Preload only the next and previous full images.

## Pitfalls
- Loading all full-size images up front: kills bandwidth.
- Swipe conflicting with vertical scroll: `touch-action: pan-y` on the image.
- Missing alt text on full image: copy it from the thumbnail.

## Done when
- [ ] Keyboard: open with Enter, navigate with arrows, close with Esc.
- [ ] Swipe works on iOS and Android.
- [ ] Counter announces position to screen readers.
