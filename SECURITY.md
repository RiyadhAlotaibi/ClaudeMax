# Security Policy

ClaudeMax runs scripts on your computer, so safety is part of the design.

## Built-in safety rules

- Every PC care script reports only. Nothing is installed, deleted or changed unless you pass an explicit switch (`-Apply`, `-Install`, `-All`, `-Id`, `-Scan`, `-Upload`) after you agree.
- Cleanup never touches Documents, Desktop, Downloads, Pictures or project folders.
- Files are uploaded to VirusTotal only with `-Upload` and your consent. Hash lookups upload nothing.
- Claude never types passwords or one-time codes. When a site needs a sign-in, it asks you to sign in yourself.
- Security content is defensive: protecting and testing systems you own.
- No telemetry. ClaudeMax stores its settings in `~/.claude/claudemax/state.json` on your machine only.

## Supported versions

The latest release on the `main` branch receives fixes.

## Reporting a vulnerability

Please do not open a public issue for security problems. Use GitHub's private vulnerability reporting on this repository (Security tab, "Report a vulnerability"), or contact [Riyadh Alotaibi](https://github.com/RiyadhAlotaibi). Include the steps to reproduce and the affected file. You will get a reply within a few days, and credit in the release notes if you want it.
