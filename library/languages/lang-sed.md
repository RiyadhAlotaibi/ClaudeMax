---
id: lang-sed
title: sed
category: languages
tags: [sed, stream-editor, regex, text, in-place, unix]
summary: Edit text streams and files with sed safely: substitutions, addresses, ranges, in-place edits on GNU and BSD, and hold space.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# sed

**Use when:** making line-based edits across files (rename a setting, strip lines, extract a block) from the shell or a CI step.

## Quick start
```bash
sed --version 2>/dev/null | head -1 || echo "BSD sed"
sed -n '10,20p' file.txt                    # print lines 10 to 20
sed 's/http:/https:/g' config.ini           # preview to stdout first
sed -i.bak 's/http:/https:/g' config.ini    # in place with backup (works on GNU and BSD)
sed -E 's/([0-9]{4})-([0-9]{2})-([0-9]{2})/\3\/\2\/\1/' dates.txt
```

## Snippet
```bash
# 1) Change a key's value only inside the [database] section of an INI file
sed -E '/^\[database\]/,/^\[/ s/^(port[[:space:]]*=[[:space:]]*).*/\15433/' app.ini

# 2) Delete comment lines and blank lines
sed -E '/^[[:space:]]*(#|$)/d' nginx.conf

# 3) Use another delimiter when the pattern has slashes
sed 's|/var/www/old|/srv/site|g' deploy.sh

# 4) Print the block between two markers, markers excluded
sed -n '/BEGIN CERT/,/END CERT/{//!p;}' bundle.pem

# 5) Join every line ending in a backslash with the next one (hold/loop)
sed -e ':a' -e '/\\$/N; s/\\\n//; ta' long.sh

# 6) Script file for many edits
cat > fix.sed <<'SED'
s/colour/color/g
/^DEBUG=/c\
DEBUG=false
SED
sed -f fix.sed settings.env
```

## Core moves
- Always preview without `-i`, then diff: `sed '...' f | diff f -`.
- Addresses: `5`, `$`, `/re/`, ranges `/start/,/end/`, negation `/re/!`.
- Commands: `s` substitute, `d` delete, `p` print (with `-n`), `a`/`i`/`c` append, insert, change.
- `-E` turns on extended regex, so `( ) { } + ?` need no backslashes.
- `&` in the replacement is the whole match; `\1` to `\9` are groups.
- Pick any delimiter for `s`: `s|a|b|`, `s#a#b#`.

## Pitfalls
- In-place differs: GNU accepts `-i`, BSD/macOS needs `-i ''`; `-i.bak` works on both.
- Replacement text containing `&`, `\` or the delimiter must be escaped, especially when it comes from a variable.
- sed is line-based; multi-line edits need `N`, hold space or a real parser (use `jq`, `yq` or xmllint for structured files).
- Greedy `.*` eats as much as possible; use a negated class like `[^"]*`.
- `-i` across many files is a destructive change; back up or use git, and confirm first (ask first).

## Done when
- [ ] Previewed output reviewed (or diffed) before editing in place.
- [ ] Command works on the target sed (GNU or BSD).
- [ ] Backup or clean git state exists for edited files.
- [ ] Structured formats (JSON, YAML, XML) edited with a parser instead.
