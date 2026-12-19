---
id: gh-git-lfs
title: Large files with Git LFS
category: github
tags: [git-lfs, large-files, binaries, assets, storage, migrate]
summary: Store videos, design files, fonts and binaries with Git LFS, migrate existing large files and watch storage quotas.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Large files with Git LFS

**Use when:** a repo needs files over a few MB (PSD, video, datasets, model weights, installers), or a push fails with "file exceeds 100 MB".

## Quick start
```bash
git lfs install                                  # once per machine (ask first)
git lfs track "*.psd" "*.mp4" "*.zip" "assets/fonts/*.ttf"
git add .gitattributes
git add design/hero.psd
git commit -m "chore: track design files with LFS"
git push                                         # (ask first)
git lfs ls-files
```
Move files that are already in history into LFS:
```bash
git lfs migrate info --everything --top=10       # see what is large
git lfs migrate import --everything --include="*.psd,*.mp4"   # rewrites history (ask first)
git push --force-with-lease --all                # (ask first)
```

## Core moves
- GitHub blocks files over 100 MB in normal Git and warns over 50 MB.
- LFS stores a small pointer in Git and the real file on GitHub's LFS storage.
- Free accounts include 1 GB storage and 1 GB bandwidth per month for LFS; extra comes in data packs.
- Track by pattern in `.gitattributes` and commit that file before adding the large files.
- CI checkouts need `with: { lfs: true }` on `actions/checkout` or files arrive as pointers.
- Skip downloads when not needed: `GIT_LFS_SKIP_SMUDGE=1 git clone ...`, then `git lfs pull --include="assets/*"`.
- Consider alternatives: release assets for installers, object storage or a CDN for videos, DVC for datasets.

## Pitfalls
- Adding files before tracking them puts them in normal Git; use `migrate import` to fix.
- Forks consume the parent repo's LFS bandwidth when they pull.
- Deleting a file does not free LFS storage; it stays until the repo's LFS objects are purged (contact support or recreate the repo).
- GitHub Pages does not serve LFS files.

## Done when
- [ ] `.gitattributes` tracks the large file types.
- [ ] `git lfs ls-files` lists them and no file over 50 MB is in plain Git.
- [ ] CI checks out LFS files when needed.
- [ ] LFS storage and bandwidth usage are within the quota.
