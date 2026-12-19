---
id: web-nextjs
title: Next.js in the house style
category: web-design
tags: [nextjs, react, app-router, server-components, next-font, metadata]
summary: Set up a Next.js App Router site with house tokens, next/font for Inter, Instrument Serif and Plex Arabic, metadata API and RTL.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Next.js in the house style

**Use when:** building a React site or app that needs server rendering, routing, SEO and API routes in one framework.

## Quick start
```bash
npx create-next-app@latest riyadh-web --ts --app --eslint --src-dir --import-alias "@/*"   # (ask first)
cd riyadh-web && npm run dev
```
Copy `claudemax.css` to `src/app/claudemax.css`.

## Snippet
```tsx
// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter, Instrument_Serif, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './claudemax.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif' });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ['arabic'], weight: ['400', '500', '600'], variable: '--font-ar' });

export const metadata: Metadata = {
  metadataBase: new URL('https://riyadhshop.example'),
  title: { default: 'RiyadhShop', template: '%s | RiyadhShop' },
  description: 'Considered pieces, delivered across Saudi Arabia.',
  openGraph: { images: '/og.jpg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = 'en'; // from route segment [lang] in bilingual sites
  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-theme="shop" suppressHydrationWarning
      className={`${inter.variable} ${serif.variable} ${arabic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```
```css
/* claudemax.css additions */
:root { --cm-font: var(--font-inter), system-ui, sans-serif; --cm-font-display: var(--font-serif), Georgia, serif; }
:lang(ar) { --cm-font: var(--font-ar), system-ui, sans-serif; }
```
```tsx
// src/app/page.tsx  (server component: zero client JS by default)
export default function Home() {
  return (<section className="hero"><h1>Pieces made to <em>last</em></h1><a className="btn" href="/shop">Shop now</a></section>);
}
```

## Core moves
- Server components by default; add `'use client'` only on interactive leaves (theme switch, cart drawer).
- `next/font` self-hosts fonts and removes layout shift; expose them as CSS variables into `--cm-*`.
- `next/image` with `sizes` and `priority` on the hero only.
- Per-page `generateMetadata` for titles, OG and canonical; `app/sitemap.ts` and `app/robots.ts` for SEO files.
- Theme: inline boot script in `layout.tsx` via `<script dangerouslySetInnerHTML>` with a static string (no user data) to avoid flash; `suppressHydrationWarning` on `<html>`.
- Bilingual: `app/[lang]/...` segment, `generateStaticParams` returning `ar` and `en`.
- Security headers in `next.config.ts` `headers()`: CSP, `X-Content-Type-Options: nosniff`, `Referrer-Policy`.

## Pitfalls
- Marking whole pages `'use client'`: ships the entire tree as JS.
- Using `dangerouslySetInnerHTML` with CMS or user content: sanitize first (DOMPurify on the server) or render as text.
- Reading `window` in server components: move it into a client component or `useEffect`.

## Done when
- [ ] `npm run build` passes with no type errors.
- [ ] Home ships under 100 KB of client JS (check build output).
- [ ] Fonts load with no CLS; Arabic route renders RTL with Plex Arabic.
- [ ] `/sitemap.xml` and `/robots.txt` generated.
