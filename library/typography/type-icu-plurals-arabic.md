---
id: type-icu-plurals-arabic
title: ICU MessageFormat and Arabic plurals (six forms)
category: typography
tags: [i18n, icu, messageformat, plurals, arabic, formatjs, i18next, gender]
summary: Write ICU messages that handle Arabic's six plural forms and gender, and wire them with FormatJS or i18next.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# ICU MessageFormat and Arabic plurals

**Use when:** UI text contains counts ("3 items", "11 days") or gendered phrases in Arabic, or you set up i18n for any multilingual product.

## Arabic plural categories (CLDR)
| Category | Numbers | Example noun form |
| --- | --- | --- |
| zero | 0 | لا توجد منتجات |
| one | 1 | منتج واحد |
| two | 2 | منتجان |
| few | n % 100 in 3..10 (3 to 10, 103, 205) | ٣ منتجات |
| many | n % 100 in 11..99 (11, 99, 111) | ١١ منتجًا |
| other | everything else (100, 101, 102, 1000, decimals) | ١٠٠ منتج |

## Quick start
```json
{
  "cart.count": "{count, plural, zero {السلة فارغة} one {منتج واحد} two {منتجان} few {# منتجات} many {# منتجًا} other {# منتج}}",
  "welcome": "{gender, select, female {أهلًا بكِ يا {name}} male {أهلًا بك يا {name}} other {أهلًا {name}}}"
}
```
```js
import { IntlMessageFormat } from "intl-messageformat";   // (ask first: npm i intl-messageformat)
const msg = new IntlMessageFormat(messages["cart.count"], "ar-SA-u-nu-latn");
[0, 1, 2, 3, 11, 100, 103].map(n => msg.format({ count: n }));
new Intl.PluralRules("ar").select(111);   // "many"
```

## Core moves
- Always provide all six categories for Arabic; English needs only `one` and `other`.
- `#` inserts the locale-formatted number; `=0 {...}` matches an exact value and beats categories.
- Gender matters in Arabic (verbs, adjectives, "you"); use `select` with `female`, `male`, `other`.
- i18next without ICU: keys with suffixes `_zero`, `_one`, `_two`, `_few`, `_many`, `_other` (JSON v4) driven by `Intl.PluralRules`. Or add `i18next-icu` for full ICU syntax.
- Python: Babel `format_decimal` plus `Locale("ar").plural_form(n)` for categories; or PyICU for full MessageFormat.
- Write whole sentences per message; never build sentences by concatenation.
- Give translators context comments for each key (where it appears, max length).

## Pitfalls
- Only `one` and `other` in Arabic files, producing "٣ منتج". Fix: lint that Arabic messages include all six categories.
- Testing only 1, 2 and 5. Fix: test 0, 1, 2, 3, 10, 11, 99, 100, 101, 103, 111.
- Gender defaulting to masculine for all users. Fix: `other` branch with neutral phrasing when gender is unknown.

## Done when
- [ ] Every Arabic plural message has zero, one, two, few, many, other.
- [ ] Gendered strings use `select` with a neutral fallback.
- [ ] Automated test covers the boundary numbers above.
