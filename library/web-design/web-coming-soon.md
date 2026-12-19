---
id: web-coming-soon
title: Coming soon page
category: web-design
tags: [coming-soon, waitlist, countdown, launch, email-capture]
summary: Ship a launch-ready coming soon page with gradient type, a real countdown, waitlist form with honeypot and noindex control.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Coming soon page

**Use when:** a product or store is not live yet and needs to collect interest, emails or social follows before launch.

## Quick start
```html
<main class="soon">
  <p class="eyebrow">Launching 1 February 2027</p>
  <h1>Something <em>beautiful</em> is coming</h1>
  <div class="countdown" data-launch="2027-02-01T18:00:00+03:00" aria-live="off">
    <div><b data-u="d">00</b><span>days</span></div><div><b data-u="h">00</b><span>hours</span></div>
    <div><b data-u="m">00</b><span>min</span></div><div><b data-u="s">00</b><span>sec</span></div>
  </div>
  <form class="waitlist" action="/api/waitlist" method="post">
    <input type="email" name="email" required autocomplete="email" placeholder="you@example.com" aria-label="Email">
    <input type="text" name="website" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
    <button class="btn">Notify me</button>
  </form>
</main>
```

## Snippet
```css
.soon { min-height: 100svh; display: grid; place-content: center; text-align: center; gap: 28px; padding: 24px;
  background: radial-gradient(60% 50% at 50% 0%, color-mix(in srgb, var(--cm-accent) 18%, transparent), transparent), var(--cm-bg); }
.soon h1 { font-family: "Instrument Serif", serif; font-weight: 400; font-size: clamp(48px, 9vw, 112px); line-height: .95; }
.soon h1 em { background: var(--cm-grad); -webkit-background-clip: text; background-clip: text; color: transparent; }
.countdown { display: flex; justify-content: center; gap: 12px; }
.countdown div { min-width: 84px; padding: 14px 8px; border: 1px solid var(--cm-line); border-radius: 20px; background: var(--cm-surface); }
.countdown b { display: block; font-size: 36px; font-variant-numeric: tabular-nums; }
.countdown span { font-size: 12px; color: var(--cm-muted); text-transform: uppercase; letter-spacing: .1em; }
.waitlist { display: flex; gap: 8px; width: min(460px, 100%); margin-inline: auto; padding: 6px; border-radius: 999px; border: 1px solid var(--cm-line); }
.waitlist input[type=email] { flex: 1; border: 0; background: none; padding-inline: 14px; outline: none; }
.hp { position: absolute; inset-inline-start: -9999px; }
```
```js
const el = document.querySelector('.countdown'), end = new Date(el.dataset.launch).getTime();
const tick = () => {
  let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
  const v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  for (const k in v) el.querySelector(`[data-u=${k}]`).textContent = String(v[k]).padStart(2, '0');
  if (s > 0) setTimeout(tick, 1000 - Date.now() % 1000);
};
tick();
```

## Core moves
- Set the launch time with a timezone offset (`+03:00` for Riyadh) so every visitor sees the same moment.
- Honeypot field + server side rate limit instead of a CAPTCHA.
- Double opt-in email confirms the address; store consent time.
- Add `<meta name="robots" content="noindex">` only if the final site will live on another URL.
- Social links and an OG image so shares look good before launch.

## Pitfalls
- Countdown hitting zero and showing negatives: clamp at 0 and swap to "We are live".
- Screen readers reading every second: keep `aria-live="off"` on the countdown.
- Storing emails without consent or with no unsubscribe link: record opt-in time and add unsubscribe to every email.

## Done when
- [ ] Waitlist submissions are stored and confirmed by email.
- [ ] Countdown correct across timezones and stops at zero.
- [ ] Page weight under 150 KB and works without JS (form still posts).
