---
id: sec-owasp-xss
title: OWASP XSS Prevention
category: security
tags: [owasp, xss, output-encoding, dompurify]
summary: Stop reflected, stored and DOM XSS with contextual output encoding, safe DOM APIs, sanitizing rich HTML and a strict CSP.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OWASP XSS Prevention

**Use when:** User-controlled text is rendered into HTML, attributes, URLs or scripts, or the code uses innerHTML, dangerouslySetInnerHTML or v-html.

## Quick start
```js
// Safe: textContent never parses HTML
el.textContent = comment.body;
// Rich HTML from users: sanitize with DOMPurify first
import DOMPurify from 'dompurify';
el.innerHTML = DOMPurify.sanitize(html, { ALLOWED_TAGS: ['b','i','a','p','ul','li'], ALLOWED_ATTR: ['href'] });
// URLs: allow only http(s)
const safeUrl = (u) => { try { const x = new URL(u, location.origin); return ['http:','https:'].includes(x.protocol) ? x.href : '#'; } catch { return '#'; } };
```

## Core moves
- Rely on framework auto-escaping (React JSX, Vue `{{ }}`, Jinja2 autoescape, Razor) and grep for its bypasses: `dangerouslySetInnerHTML`, `v-html`, `|safe`, `Html.Raw`, `innerHTML`, `insertAdjacentHTML`, `document.write`.
- Encode for the context: HTML body, attribute (always quote attributes), JavaScript string, URL parameter (`encodeURIComponent`) and CSS each need different encoding.
- Never put user data inside `<script>` blocks; pass it via `data-` attributes or a JSON script tag with `<` escaped as `\u003c`.
- Validate `href`/`src` schemes: block `javascript:`, `data:` and `vbscript:` URLs.
- Sanitize rich text server side too (bleach/nh3 in Python, HtmlSanitizer in .NET, DOMPurify with jsdom in Node).
- Set a CSP with nonces and `object-src 'none'` as a second layer (see sec-content-security-policy).
- Mark session cookies `HttpOnly` so a successful XSS cannot read them directly.
- Consider Trusted Types (`require-trusted-types-for 'script'`) to make DOM sinks fail closed in Chromium.

## Pitfalls
- Sanitizing on input then editing the stored value later; sanitize on output, or both.
- Markdown renderers allow raw HTML by default; disable it (`html: false` in markdown-it).
- Escaping `<` but not quotes breaks out of unquoted or single-quoted attributes.
- jQuery `$(userString)` parses HTML; use `$('<div>').text(userString)`.

## Done when
- [ ] Grep for raw HTML sinks shows only reviewed, sanitized uses.
- [ ] Payload `"><img src=x onerror=alert(1)>` renders as text in every input field you test.
- [ ] CSP is enforced (not report-only) with no `unsafe-inline` for scripts.
- [ ] Semgrep `p/xss` passes in CI.
