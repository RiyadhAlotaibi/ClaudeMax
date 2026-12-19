---
id: ops-windows-iis-deploy
title: Windows Server and IIS deploy
category: devops
tags: [windows-server, iis, aspnet-core, powershell, web-deploy, hosting-bundle]
summary: Host ASP.NET Core and static sites on Windows Server IIS with the hosting bundle, app pools, bindings, HTTPS and scripted deploys.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Windows Server and IIS deploy

**Use when:** the target is a Windows Server (on-prem, Azure VM, Windows VPS) running IIS, usually for ASP.NET or ASP.NET Core.

## Quick start
```powershell
# run in an elevated PowerShell (ask first for each install)
Install-WindowsFeature -Name Web-Server -IncludeManagementTools
# then install the ASP.NET Core Hosting Bundle for your .NET version, and run: iisreset

Import-Module WebAdministration
New-Item -ItemType Directory -Force C:\sites\myapp
New-WebAppPool -Name myapp
Set-ItemProperty IIS:\AppPools\myapp -Name managedRuntimeVersion -Value ""   # No Managed Code for .NET Core
New-Website -Name myapp -Port 80 -HostHeader myapp.example.com -PhysicalPath C:\sites\myapp -ApplicationPool myapp
```
Deploy a new build:
```powershell
dotnet publish -c Release -o .\out
New-Item C:\sites\myapp\app_offline.htm -Value "Updating, back in a minute"   # stops the app, releases file locks (ask first)
robocopy .\out C:\sites\myapp /MIR /XF app_offline.htm web.config.bak /XD logs  # (ask first)
Remove-Item C:\sites\myapp\app_offline.htm                                    # (ask first)
```

## Core moves
- ASP.NET Core runs out of process or in process through the ASP.NET Core Module; the hosting bundle installs it.
- App pool for .NET Core: "No Managed Code", identity `ApplicationPoolIdentity`; grant it read on the folder only.
- HTTPS: bind 443 with a certificate; free certificates with win-acme (`wacs.exe`) renew automatically.
- Environment variables per site in `web.config` under `<aspNetCore><environmentVariables>`.
- Turn on stdout logs briefly when debugging 500.30 errors: `stdoutLogEnabled="true"`, then turn off.
- Open only needed ports: `New-NetFirewallRule -DisplayName "HTTPS" -Direction Inbound -LocalPort 443 -Protocol TCP -Action Allow` (ask first).
- Static SPA on IIS needs the URL Rewrite module and a rewrite rule to `index.html`.

## Pitfalls
- HTTP Error 500.19: a module (URL Rewrite, hosting bundle) is missing or `web.config` is invalid.
- 500.30 or 502.5: the app failed to start; check Event Viewer, Application log, and stdout logs.
- `robocopy /MIR` to the wrong folder deletes files; double check the destination.
- Files locked during copy: always use `app_offline.htm` or stop the app pool first.

## Done when
- [ ] Site runs in its own app pool with least-privilege identity.
- [ ] HTTPS binding is active with auto renewal.
- [ ] Deploy script is in the repo and uses `app_offline.htm`.
- [ ] Logs and Event Viewer show a clean start.
