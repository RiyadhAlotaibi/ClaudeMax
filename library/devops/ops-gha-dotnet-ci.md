---
id: ops-gha-dotnet-ci
title: GitHub Actions CI for .NET
category: devops
tags: [github-actions, ci, dotnet, csharp, nuget, xunit]
summary: Restore, build and test .NET solutions in GitHub Actions with NuGet cache, test results and a publish artifact.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GitHub Actions CI for .NET

**Use when:** a C# or F# solution (ASP.NET Core, console, WinForms, WPF, MAUI library) needs build and test checks.

## Quick start
```yaml
# .github/workflows/dotnet.yml
name: .NET
on: [push, pull_request]
permissions: { contents: read }
jobs:
  build:
    runs-on: ubuntu-latest   # use windows-latest for WinForms or WPF
    env:
      DOTNET_NOLOGO: true
      DOTNET_CLI_TELEMETRY_OPTOUT: true
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-dotnet@v4
        with:
          global-json-file: global.json
          cache: true
          cache-dependency-path: "**/packages.lock.json"
      - run: dotnet restore --locked-mode
      - run: dotnet build --no-restore -c Release -warnaserror
      - run: dotnet test --no-build -c Release --logger trx --collect:"XPlat Code Coverage"
      - run: dotnet publish src/Api -c Release -o out --no-build
      - uses: actions/upload-artifact@v4
        with: { name: api, path: out }
```

## Core moves
- Pin the SDK with `global.json` (`{"sdk":{"version":"8.0.404","rollForward":"latestFeature"}}`).
- Enable lock files with `<RestorePackagesWithLockFile>true</RestorePackagesWithLockFile>` in `Directory.Build.props`, then use `--locked-mode`.
- Treat warnings as errors in CI only: `-warnaserror` keeps local builds friendly.
- `dotnet format --verify-no-changes` enforces `.editorconfig` style.
- Desktop apps (WPF, WinForms) must build on `windows-latest`.
- Self-contained single file: `dotnet publish -r win-x64 -p:PublishSingleFile=true --self-contained`.

## Pitfalls
- `NETSDK1045` (SDK too old): the runner SDK does not match the target framework; fix `global.json`.
- Tests that touch real file paths with backslashes fail on Linux; use `Path.Combine`.
- `--no-build` after a build in a different configuration fails; keep `-c Release` everywhere.
- Private NuGet feeds need `dotnet nuget add source` with a token from secrets.

## Done when
- [ ] Restore, build, test and publish succeed in one workflow.
- [ ] SDK version is pinned in `global.json`.
- [ ] Test results or coverage are uploaded.
- [ ] Build artifact is downloadable from the run page.
