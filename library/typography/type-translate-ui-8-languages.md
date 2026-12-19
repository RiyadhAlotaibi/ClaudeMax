---
id: type-translate-ui-8-languages
title: Translating UI to 8 languages
category: typography
tags: [i18n, l10n, translation, arabic, turkish, persian, urdu, french, spanish, indonesian]
summary: Localize a UI into Arabic, English, Turkish, Persian, Urdu, French, Spanish and Indonesian with the right fonts, plurals and script rules.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Translating UI to 8 languages

**Use when:** a product or the ClaudeMax interface must work in Arabic, English, Turkish, Persian, Urdu, French, Spanish and Indonesian.

## Language sheet
| Code | Native name | Dir | Plural categories | Font suggestion | Watch out for |
| --- | --- | --- | --- | --- | --- |
| ar | العربية | rtl | zero, one, two, few, many, other | IBM Plex Sans Arabic | gender, six plurals, digits |
| en | English | ltr | one, other | Inter | source language, keep it plain |
| tr | Türkçe | ltr | one, other | Inter | dotted İ i and dotless I ı casing |
| fa | فارسی | rtl | one, other | Vazirmatn | ی and ک letters, ZWNJ, Persian digits |
| ur | اردو | rtl | one, other | Noto Nastaliq Urdu | Nastaliq needs line height 2.2+ |
| fr | Français | ltr | one, many, other | Inter | narrow no-break space before ? ! ; |
| es | Español | ltr | one, many, other | Inter | ¿ ¡ marks, about 25 percent longer |
| id | Bahasa Indonesia | ltr | other | Inter | no plural forms, formal "Anda" |

## Quick start
```
locales/
  ar.json  en.json  tr.json  fa.json  ur.json  fr.json  es.json  id.json
```
```js
const RTL = new Set(["ar", "fa", "ur"]);
document.documentElement.lang = lang;
document.documentElement.dir = RTL.has(lang) ? "rtl" : "ltr";
"istanbul".toLocaleUpperCase("tr");   // "İSTANBUL"
```

## Core moves
- English is the source; every key has a context note and a max length.
- Use ICU messages for plurals and gender (see type-icu-plurals-arabic); Persian, Urdu and Turkish use `one` and `other`; Indonesian only `other`.
- Persian: use Persian ی (U+06CC) and ک (U+06A9), not Arabic ي and ك; keep ZWNJ (U+200C) in words like "می‌خواهم"; Persian digits via `fa` locale.
- Urdu: Nastaliq font and generous line height; keep UI labels short.
- French: use U+202F narrow no-break space before ? ! ; and U+00A0 before :, and guillemets « » for quotes.
- Plan for text expansion: buttons and labels flexible, no fixed widths; test with the longest language.
- Language switcher shows native names, never flags.
- Machine translation is a draft; native reviewers approve each language before release.

## Pitfalls
- `toUpperCase()` on Turkish text producing wrong I. Fix: `toLocaleUpperCase("tr")`.
- Searching Persian text typed with Arabic letters failing. Fix: normalize ي to ی and ك to ک when indexing.
- Untranslated keys silently showing English. Fix: CI check for missing keys per locale.

## Done when
- [ ] All 8 locale files complete with no missing keys.
- [ ] RTL locales switch `dir` and fonts.
- [ ] Plurals and locale-specific punctuation verified by native speakers.
