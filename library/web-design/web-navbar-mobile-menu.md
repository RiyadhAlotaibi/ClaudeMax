---
id: web-navbar-mobile-menu
title: Navbar with mobile menu
category: web-design
tags: [navbar, header, mobile-menu, hamburger, sticky, a11y]
summary: Build a sticky blurred navbar that collapses to an accessible full-screen mobile menu with focus handling, Esc and scroll lock.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Navbar with mobile menu

**Use when:** any site header with 3 to 7 links that must work on phones. For many categories with columns, see `web-mega-menu`.

## Quick start
```html
<header class="nav" id="nav">
  <a class="logo" href="/">Riyadh<em>Shop</em></a>
  <nav id="menu" class="menu" aria-label="Main">
    <a href="/shop" aria-current="page">Shop</a><a href="/about">About</a><a href="/journal">Journal</a>
  </nav>
  <a class="btn sm" href="/cart">Cart</a>
  <button class="burger" aria-controls="menu" aria-expanded="false" aria-label="Open menu"><span></span><span></span></button>
</header>
```

## Snippet
```css
.nav { position: sticky; top: 0; z-index: 50; display: flex; align-items: center; gap: 28px; height: 72px; padding-inline: 24px;
  background: color-mix(in srgb, var(--cm-bg) 86%, transparent); backdrop-filter: saturate(180%) blur(16px);
  border-bottom: 1px solid transparent; transition: border-color .3s; }
.nav.scrolled { border-bottom-color: var(--cm-line); }
.logo { font-weight: 700; font-size: 21px; letter-spacing: -.03em; margin-inline-end: auto; }
.logo em { font-family: "Instrument Serif", serif; font-weight: 400; color: var(--cm-accent); }
.menu { display: flex; gap: 24px; }
.menu a { color: var(--cm-muted); transition: color .2s; } .menu a:hover, .menu a[aria-current] { color: var(--cm-ink); }
.burger { display: none; width: 44px; height: 44px; border: 0; border-radius: 999px; background: var(--cm-surface); }
.burger span { display: block; width: 18px; height: 1.5px; background: var(--cm-ink); margin: 5px auto; transition: transform .3s var(--cm-ease); }
.burger[aria-expanded=true] span:first-child { transform: translateY(3.25px) rotate(45deg); }
.burger[aria-expanded=true] span:last-child { transform: translateY(-3.25px) rotate(-45deg); }
@media (max-width: 820px) {
  .burger { display: block; }
  .menu { position: fixed; inset: 72px 0 0; flex-direction: column; gap: 4px; padding: 24px; background: var(--cm-bg);
    opacity: 0; visibility: hidden; transform: translateY(-8px); transition: .35s var(--cm-ease); }
  .menu.open { opacity: 1; visibility: visible; transform: none; }
  .menu a { font-family: "Instrument Serif", serif; font-size: 36px; color: var(--cm-ink); padding-block: 8px; }
}
```
```js
const nav = document.getElementById('nav'), btn = nav.querySelector('.burger'), menu = document.getElementById('menu');
const setOpen = open => { btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.classList.toggle('open', open); document.body.style.overflow = open ? 'hidden' : '';
  if (open) menu.querySelector('a').focus(); };
btn.onclick = () => setOpen(btn.getAttribute('aria-expanded') !== 'true');
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setOpen(false); btn.focus(); } });
menu.addEventListener('click', e => e.target.closest('a') && setOpen(false));
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 8), { passive: true });
```

## Core moves
- Real `<button>` with `aria-expanded` and `aria-controls`; never a `div`.
- `visibility: hidden` on the closed menu so hidden links are not tabbable.
- Close on Esc, on link click and on resize past the breakpoint.
- Mark the current page with `aria-current="page"`.
- Keep tap targets 44 px; logo and cart always visible.

## Pitfalls
- `display: none` toggling kills the transition: use opacity + visibility.
- Background scrolls behind the open menu: lock `body` overflow.
- Blur header over white text heroes: test contrast in both states.

## Done when
- [ ] Menu opens, closes and traps no focus incorrectly with keyboard only.
- [ ] Screen reader announces expanded/collapsed.
- [ ] Header border appears after 8 px scroll.
- [ ] Works in RTL (logo on the right, burger on the left automatically).
