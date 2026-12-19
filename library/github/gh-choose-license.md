---
id: gh-choose-license
title: Choosing a license
category: github
tags: [license, mit, apache-2, gpl, open-source, legal]
summary: Pick and add the right open-source license (MIT, Apache-2.0, GPL-3.0, AGPL-3.0) so others know how they may use your code.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Choosing a license

**Use when:** publishing code publicly, accepting contributions, or using someone else's code in your project.

## Quick start
| Goal | License | What it means |
| --- | --- | --- |
| Max adoption, simple | MIT | Anyone can use, modify, sell; must keep the notice |
| Adoption + patent protection | Apache-2.0 | Like MIT plus an explicit patent grant and NOTICE file |
| Keep derivatives open | GPL-3.0 | Distributed changes must stay GPL |
| Keep hosted services open too | AGPL-3.0 | Network use counts as distribution |
| Docs, images, fonts | CC BY 4.0 or OFL-1.1 (fonts) | Content licenses, not for code |
| Not open source | No license file | All rights reserved; others may only view |

```bash
gh repo create my-tool --public --license mit        # new repo with license (ask first)
curl -s https://api.github.com/licenses/mit | jq -r .body > LICENSE   # then fill [year] and [fullname]
```
```text
MIT License

Copyright (c) 2026 Riyadh Alotaibi
```

## Core moves
- Default to MIT for tools and libraries when you want people to use them freely.
- Choose Apache-2.0 when companies are the main users and patents matter.
- Choose GPL or AGPL only if you are willing to enforce copyleft and accept fewer corporate users.
- Put the license in a `LICENSE` file at the root; GitHub detects it and shows it in the About box.
- Add `"license": "MIT"` to `package.json`, `license = "MIT"` in `pyproject.toml` or `Cargo.toml`, using SPDX IDs.
- Check dependency licenses before release: `npx license-checker --summary` or `pip-licenses`.
- Fonts and images you bundle keep their own licenses; list them in a `THIRD_PARTY_NOTICES` file.

## Pitfalls
- No license means nobody may legally reuse the code, even if the repo is public.
- Copying GPL code into an MIT project forces the combined work under GPL.
- Changing the license later needs consent from all contributors unless they signed a CLA.
- This is general guidance, not legal advice; ask a lawyer for commercial or dual-license plans.

## Done when
- [ ] `LICENSE` file exists with the correct year and holder name.
- [ ] GitHub shows the license in the About sidebar.
- [ ] Package manifests use the SPDX identifier.
- [ ] Third-party assets and their licenses are listed.
