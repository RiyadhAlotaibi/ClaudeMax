---
id: web-react-vite
title: React with Vite in the house style
category: web-design
tags: [react, vite, spa, components, theme-context, router]
summary: Scaffold a React + Vite SPA with house tokens, a typed theme hook, reusable Button and Card components, and React Router.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# React with Vite in the house style

**Use when:** building a client-side app (dashboard, tool, widget, admin) where SEO matters less and fast dev feedback matters more.

## Quick start
```bash
npm create vite@latest riyadh-app -- --template react-ts   # (ask first)
cd riyadh-app && npm install && npm i react-router         # (ask first)
npm run dev
```
Copy `claudemax.css` to `src/` and import it in `main.tsx`.

## Snippet
```tsx
// src/useTheme.ts
import { useEffect, useState } from 'react';
export const THEMES = ['shop', 'night', 'gold', 'royal-gold', 'rose', 'emerald', 'mint', 'grape', 'soft-dark', 'noir'] as const;
export type Theme = typeof THEMES[number];
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('cm-theme');
    return (THEMES as readonly string[]).includes(saved ?? '') ? saved as Theme : 'shop';
  });
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('cm-theme', theme); }, [theme]);
  return [theme, setTheme] as const;
}
```
```tsx
// src/ui.tsx
import type { ComponentProps, ReactNode } from 'react';
type BtnProps = ComponentProps<'button'> & { variant?: 'primary' | 'ghost'; size?: 'sm' | 'md' | 'lg'; loading?: boolean };
export const Button = ({ variant = 'primary', size = 'md', loading, className = '', children, ...rest }: BtnProps) => (
  <button {...rest} aria-busy={loading || undefined} disabled={loading || rest.disabled}
    className={['btn', variant === 'ghost' && 'ghost', size !== 'md' && size, className].filter(Boolean).join(' ')}
    {...(loading ? { 'data-loading': '' } : {})}>{children}</button>
);
export const Card = ({ title, children, href }: { title: string; children: ReactNode; href: string }) => (
  <article className="card"><div className="card-body"><h3><a className="stretched" href={href}>{title}</a></h3>{children}</div></article>
);
```
```tsx
// src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router';
import './claudemax.css';
import App from './App';
createRoot(document.getElementById('root')!).render(
  <StrictMode><BrowserRouter><Routes><Route path="/*" element={<App />} /></Routes></BrowserRouter></StrictMode>);
```
Add the inline theme boot script from `web-dark-mode-theming` to `index.html` to avoid the flash.

## Core moves
- Components output the same class names as the vanilla playbooks (`btn`, `card`, `pcard`) so CSS is shared.
- Theme hook validates stored values against the list before applying.
- Lazy load routes: `const Orders = lazy(() => import('./pages/Orders'))` inside `<Suspense>`.
- Server state with TanStack Query or simple `fetch` + `AbortController` in effects.
- Build: `npm run build` outputs `dist/`; host on any static host with SPA fallback to `index.html`.
- Env vars must start with `VITE_` and are public; never put secrets in them.

## Pitfalls
- `dangerouslySetInnerHTML` with user content: XSS. Render text or sanitize with DOMPurify.
- Deep links 404 on static hosts: configure the SPA fallback (`_redirects: /* /index.html 200`).
- Context re-rendering the whole app on theme change: theme lives on `<html>`, CSS does the work.

## Done when
- [ ] `npm run build` with zero TypeScript errors.
- [ ] Theme persists and survives reload without flash.
- [ ] Routes are code split; initial JS under 150 KB gzip.
