---
id: lang-regex
title: Regular expressions
category: languages
tags: [regex, pcre, validation, parsing, redos, unicode]
summary: Write correct, fast, safe regular expressions across flavors with anchors, named groups, lookarounds, Unicode and ReDoS avoidance.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Regular expressions

**Use when:** validating input, extracting fields from text or logs, search and replace in code, or reviewing a regex for bugs and performance.

## Quick start
```bash
rg -n --pcre2 '(?<=price=)\d+' logs/            # ripgrep with PCRE2 lookbehind
grep -E '^[A-Z]{2}[0-9]{2}' file.txt             # POSIX extended
python -c "import re; print(re.findall(r'\b\d{4}-\d{2}-\d{2}\b', 'on 2026-12-19 and 2027-01-02'))"
node -e "console.log('a1b22'.match(/\d+/g))"
```

## Snippet
```python
import re

# Saudi mobile: 05XXXXXXXX or +9665XXXXXXXX, nothing else on the line
SA_MOBILE = re.compile(r"^(?:\+9665|05)\d{8}$")

# Log line with named groups, verbose mode for readability
LOG = re.compile(r"""
    ^(?P<ip>\d{1,3}(?:\.\d{1,3}){3})\s
    \[(?P<ts>[^\]]+)\]\s
    "(?P<method>GET|POST|PUT|DELETE)\s(?P<path>\S+)[^"]*"\s
    (?P<status>\d{3})
""", re.VERBOSE)

m = LOG.match('203.0.113.9 [19/Dec/2026:10:00:00 +0300] "GET /api/products HTTP/1.1" 200')
print(m.group("path"), m["status"])          # /api/products 200

# Arabic letters only (Unicode block), works with Python re for the BMP range
ARABIC_WORD = re.compile(r"[؀-ۿ]+")
print(ARABIC_WORD.findall("متجر Riyadh الرياض"))   # ['متجر', 'الرياض']
```
```js
// JavaScript: Unicode property escapes need the u (or v) flag
const arabic = /\p{Script=Arabic}+/gu;
"متجر Riyadh".match(arabic);                 // ["متجر"]
```

## Core moves
- Anchor validations with `^...$` (or `\A...\z` in PCRE, Ruby) so partial matches do not pass.
- Use non-capturing groups `(?:...)` unless you need the capture; name the ones you use `(?<name>...)` or `(?P<name>...)` in Python.
- Lazy quantifiers `*?` or, better, negated classes `[^"]*` to stop at the right delimiter.
- Lookarounds `(?=...)`, `(?!...)`, `(?<=...)` assert context without consuming it (not supported in RE2 or POSIX).
- Compile once and reuse; add a comment or verbose mode for anything longer than about 30 characters.
- Write tests with matching and non-matching examples next to the pattern.

## Pitfalls
- Nested quantifiers like `(a+)+$` or `(\w+\s?)*$` cause catastrophic backtracking (ReDoS); flatten them, use atomic groups or possessive quantifiers, or run untrusted input through RE2 or a timeout.
- Flavors differ: JavaScript has no `\A`, Python uses `(?P<name>)`, POSIX lacks `\d` in basic mode, .NET allows variable-length lookbehind.
- `.` does not match newlines without the `s` (dotall) flag.
- `\w` and `\d` may match non-ASCII digits and letters with Unicode on (Python 3 str, .NET); use `[0-9]` when you mean ASCII.
- Do not parse HTML, JSON or emails fully with regex; use a parser and keep regex for simple checks.

## Done when
- [ ] Positive and negative test cases pass, including empty string and Unicode input.
- [ ] Pattern is anchored where it validates.
- [ ] No nested unbounded quantifiers on user input, or a timeout or linear engine is used.
- [ ] The pattern is documented with an example of what it matches.
