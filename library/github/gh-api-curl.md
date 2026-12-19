---
id: gh-api-curl
title: GitHub API with curl and gh api
category: github
tags: [github-api, rest, graphql, curl, pagination, rate-limit]
summary: Call the GitHub REST and GraphQL APIs with curl or gh api, handle pagination and rate limits, and keep tokens out of logs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GitHub API with curl and gh api

**Use when:** automating GitHub tasks (stats, bulk edits, reports) beyond what the gh subcommands offer.

## Quick start
```bash
# gh api reuses your login, no token handling needed
gh api repos/OWNER/REPO --jq '{stars: .stargazers_count, forks: .forks_count}'
gh api --paginate "repos/OWNER/REPO/issues?state=open&per_page=100" --jq '.[].title'
gh api graphql -f query='query { viewer { login repositories(first: 5, orderBy:{field:STARGAZERS, direction:DESC}) { nodes { name stargazerCount } } } }'
gh api -X PATCH repos/OWNER/REPO -f has_wiki=false        # (ask first)
```
Plain curl with a token from the environment:
```bash
curl -sS \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2022-11-28" \
  https://api.github.com/repos/OWNER/REPO/releases/latest | jq -r .tag_name
curl -sS -H "Authorization: Bearer $GITHUB_TOKEN" https://api.github.com/rate_limit | jq .rate
```

## Core moves
- Unauthenticated: 60 requests per hour. Authenticated: 5,000 per hour. GITHUB_TOKEN in Actions: 1,000 per hour per repo.
- Paginate with `per_page=100` and follow the `Link` header, or let `gh api --paginate` do it.
- GraphQL fetches nested data in one call (repos with stars and latest release) and saves rate limit.
- Use conditional requests (`If-None-Match` with the ETag) for polling; 304 responses do not count against the limit.
- Respect `Retry-After` and `x-ratelimit-reset` on 403 or 429; back off instead of hammering.
- Read the token from an env var or `gh auth token`; never paste it inline in a command that lands in shell history.
- In Actions use `${{ secrets.GITHUB_TOKEN }}` with minimal `permissions:`.

## Pitfalls
- `curl -v` prints the Authorization header; do not share verbose logs.
- Search API has its own limit of 30 requests per minute.
- Fine-grained tokens need the specific repo and permission; a 404 often means "no access", not "missing".
- Writing loops that create issues or comments without a dry run can spam a repo.

## Done when
- [ ] Calls work through `gh api` or curl with the token from the environment.
- [ ] Pagination returns every page.
- [ ] Rate limit is checked and respected.
- [ ] No token appears in scripts, logs or history.
