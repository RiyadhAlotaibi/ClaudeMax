---
id: gh-rewrite-history
title: Rewriting history safely and removing a co-author
category: github
tags: [git-filter-repo, rebase, history, secrets, co-author, force-with-lease]
summary: Edit commit messages, drop Co-authored-by trailers, purge leaked files with git-filter-repo and force push without losing work.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Rewriting history safely and removing a co-author

**Use when:** a secret or large file was committed, commit messages need fixing, or an unwanted `Co-authored-by` trailer must be removed.

## Quick start
Always start with a backup:
```bash
git clone --mirror https://github.com/OWNER/REPO.git REPO-backup.git
```
Remove a co-author trailer from the last commit (not pushed yet):
```bash
git commit --amend -m "$(git log -1 --format=%B | grep -v -i '^co-authored-by:')"
```
Remove it from every commit in the branch with git-filter-repo:
```bash
pip install git-filter-repo                                   # (ask first)
git filter-repo --force --message-callback '
import re
return re.sub(rb"(?im)^co-authored-by:.*\n?", b"", message)
'                                                             # rewrites all commits (ask first)
git log --format=%B | grep -ic "co-authored-by"               # expect 0
```
Purge a leaked file from all history:
```bash
git filter-repo --invert-paths --path .env --force            # (ask first)
git remote add origin https://github.com/OWNER/REPO.git       # filter-repo removes the remote
git push --force-with-lease --all && git push --force --tags  # (ask first)
```

## Core moves
- Rotate the leaked secret first; history cleanup does not un-leak it.
- Only a few recent commits: interactive rebase is fine locally, then amend messages one by one.
- `--force-with-lease` refuses to overwrite remote work you have not fetched; never plain `--force` on branches.
- Tell collaborators to re-clone or `git fetch && git reset --hard origin/main` (ask first) after a rewrite.
- Rewrites change every SHA after the edit point; signed commits must be re-signed.
- Branch protection may block force pushes; an admin temporarily allows it, then restores protection.
- Forks and existing clones keep the old history; contact GitHub Support to purge cached views of sensitive data.

## Pitfalls
- Running filter-repo on a dirty clone; it refuses without `--force` for a reason. Use a fresh clone.
- Forgetting tags: they still point at old commits with the secret.
- Rewriting `main` on a busy shared repo without warning everyone.
- Open PRs based on old SHAs break; merge or close them first.

## Done when
- [ ] A mirror backup exists before the rewrite.
- [ ] `git log` shows no unwanted trailers or files across all branches and tags.
- [ ] Remote was updated with `--force-with-lease` and collaborators were told.
- [ ] Any leaked secret has been rotated.
