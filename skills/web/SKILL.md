---
name: web
description: Build stunning websites, landing pages, online stores and dashboards in the RiyadhShop style and beyond - responsive, bilingual Arabic and English, fast, secure and animated, from a single page to a full-stack app, then preview, test and publish. Use when the user wants a website, موقع, landing page, store, متجر, portfolio, dashboard or web app.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Websites

## Start points

- `templates/landing.html` in this skill: a complete luxury landing page (hero with mesh and display type, logo strip, features, product showcase, stats with count-up, testimonials, pricing, FAQ, call to action, footer, theme switcher, RTL ready). Copy it with `claudemax.css` and `claudemax.js` from `claudemax:design-system`, then replace the content.
- Bigger apps: choose the stack by need and say why in one line.
  - Static marketing site: plain HTML or Astro.
  - App with accounts: Next.js or SvelteKit, or Express with SQLite for a light shop like RiyadhShop.
  - Store: RiyadhShop (open source), or Salla, Zid or Shopify for merchants who want hosted.

## Process

1. Content first: real headline, real sections, real product names and prices (or clearly sample data). Never lorem ipsum.
2. Pick a theme and a font preset that fit the brand (`gold` with `luxury-ar` for perfume, `night` with `tech` for software, `shop` with `riyadhshop` for fashion).
3. Build mobile first; test at 360, 768, 1280 and 1600 px.
4. Arabic: `lang="ar" dir="rtl"`, logical CSS properties, mirrored icons, Arabic font, numbers in the format the audience uses.
5. Motion with `claudemax:animation`; one hero moment, reveals on scroll.
6. Quality: Lighthouse 90+ on mobile, images in WebP or AVIF with sizes, lazy loading, no layout shift, semantic HTML, labels, alt text, keyboard reachable.
7. SEO and sharing: title, description, Open Graph image (make one in the brand style), canonical URL, sitemap, robots.txt.
8. Security for anything with a backend: `claudemax:security`.
9. Preview in the browser, check the console, click through every link and form, take a proof screenshot.
10. Publish: GitHub Pages for static sites (`claudemax:github`), or Vercel, Netlify, Cloudflare Pages, or a VPS for full-stack.

## Sections that make a page feel premium

A strong first screen (promise, proof, one button), social proof right after, benefits before features, one striking visual per section, a pricing or product block that is easy to compare, an FAQ that handles objections, and a closing call to action on a gradient or wave background.

Library: `node <plugin-root>/scripts/library.mjs list web-design` (60 playbooks: heroes, navbars, pricing tables, checkout, dashboards, RTL, SEO, performance and more), `list ecommerce`, `list backend`.
