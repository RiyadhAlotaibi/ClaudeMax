---
id: ops-azure-app-service
title: Azure App Service deploy
category: devops
tags: [azure, app-service, az-cli, dotnet, node, deployment-slots]
summary: Deploy .NET, Node or Python web apps to Azure App Service with az CLI, app settings, slots and GitHub Actions.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Azure App Service deploy

**Use when:** a web app or API should run on Azure without managing VMs, especially ASP.NET Core apps.

## Quick start
```bash
az login
az group create -n rg-myapp -l westeurope                                   # (ask first)
az appservice plan create -n plan-myapp -g rg-myapp --sku B1 --is-linux     # (ask first)
az webapp create -n myapp-prod -g rg-myapp -p plan-myapp --runtime "DOTNETCORE:8.0"   # (ask first)
az webapp config appsettings set -n myapp-prod -g rg-myapp \
  --settings ASPNETCORE_ENVIRONMENT=Production                              # (ask first)
dotnet publish -c Release -o out && cd out && zip -r ../app.zip . && cd ..
az webapp deploy -n myapp-prod -g rg-myapp --src-path app.zip --type zip    # (ask first)
az webapp log tail -n myapp-prod -g rg-myapp
```
GitHub Actions:
```yaml
- uses: azure/login@v2
  with:
    client-id: ${{ secrets.AZURE_CLIENT_ID }}
    tenant-id: ${{ secrets.AZURE_TENANT_ID }}
    subscription-id: ${{ secrets.AZURE_SUBSCRIPTION_ID }}
- uses: azure/webapps-deploy@v3
  with: { app-name: myapp-prod, package: out }
```

## Core moves
- Runtimes: `NODE:22-lts`, `PYTHON:3.12`, `DOTNETCORE:8.0`; list them with `az webapp list-runtimes --os linux`.
- App settings become environment variables; connection strings go in Configuration, Connection strings.
- Secrets: reference Key Vault with `@Microsoft.KeyVault(SecretUri=...)` in an app setting.
- Deployment slots (Standard tier and up): deploy to `staging`, warm up, then `az webapp deployment slot swap` (ask first).
- Turn on "Always On" for APIs so the first request is not slow.
- Health check path in Monitoring settings removes unhealthy instances.
- Use federated credentials (OIDC) for GitHub, not publish profiles stored as secrets.

## Pitfalls
- Free F1 tier sleeps and has 60 CPU minutes per day; use B1 or higher for anything real.
- Node apps must listen on `process.env.PORT`.
- Zip deploy of a folder that contains `node_modules` from Windows breaks native modules; build on Linux.
- Deleting the resource group deletes everything inside; confirm the name twice.

## Done when
- [ ] App runs on App Service and logs stream with `az webapp log tail`.
- [ ] Secrets come from Key Vault or app settings, not the code.
- [ ] CI deploys with OIDC login.
- [ ] Health check is set.
