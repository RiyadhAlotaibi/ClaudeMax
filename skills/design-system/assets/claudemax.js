/*
 * ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
 * Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
 * Licensed under the MIT License. See LICENSE in the project root.
 */

// Tiny motion helpers for the ClaudeMax design system, no dependencies.
//   <script src="claudemax.js" defer></script>
// - .cm-reveal elements fade up when they enter the viewport
// - .cm-stagger children get --i for cascading delays
// - [data-count="1234"] numbers count up once visible
// - .cm-magnetic buttons follow the cursor slightly
// - [data-theme-switch] buttons cycle themes and remember the choice

(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.cm-stagger').forEach((group) => {
    [...group.children].forEach((child, i) => child.style.setProperty('--i', i));
  });

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      if (e.target.dataset.count) countUp(e.target);
      io.unobserve(e.target);
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.cm-reveal, [data-count]').forEach((el) => io.observe(el));

  function countUp(el) {
    const target = Number(el.dataset.count);
    const decimals = (el.dataset.count.split('.')[1] || '').length;
    const fmt = new Intl.NumberFormat(document.documentElement.lang || 'en', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    if (reduce) { el.textContent = fmt.format(target); return; }
    const start = performance.now();
    const dur = Number(el.dataset.duration) || 1400;
    const step = (t) => {
      const p = Math.min(1, (t - start) / dur);
      el.textContent = fmt.format(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  if (!reduce) {
    document.querySelectorAll('.cm-magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.25;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  const THEMES = ['shop', 'night', 'gold', 'royal-gold', 'rose', 'emerald', 'mint', 'grape', 'soft-dark', 'noir'];
  const saved = localStorage.getItem('cm-theme');
  if (saved && THEMES.includes(saved)) document.documentElement.dataset.theme = saved;
  document.querySelectorAll('[data-theme-switch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const want = btn.dataset.themeSwitch;
      const cur = document.documentElement.dataset.theme || 'shop';
      const next = want && THEMES.includes(want) ? want : THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
      const apply = () => { document.documentElement.dataset.theme = next; localStorage.setItem('cm-theme', next); };
      if (document.startViewTransition && !reduce) document.startViewTransition(apply); else apply();
    });
  });
})();
