---
id: ops-pm2-node
title: Run Node.js apps with PM2
category: devops
tags: [pm2, node, process-manager, cluster, logs, startup]
summary: Keep Node apps alive with PM2 cluster mode, ecosystem files, log rotation, zero-downtime reload and boot startup.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Run Node.js apps with PM2

**Use when:** a Node.js app runs on a VPS or Windows server and needs auto restart, multiple CPU cores and log management.

## Quick start
```js
// ecosystem.config.cjs
module.exports = {
  apps: [{
    name: "api",
    script: "dist/server.js",
    instances: "max",
    exec_mode: "cluster",
    max_memory_restart: "400M",
    env: { NODE_ENV: "production", PORT: 3000 },
    kill_timeout: 5000,
    listen_timeout: 8000,
  }],
};
```
```bash
npm i -g pm2                                 # (ask first)
pm2 start ecosystem.config.cjs               # (ask first)
pm2 status
pm2 logs api --lines 100
pm2 reload api                               # zero downtime in cluster mode
pm2 startup && pm2 save                      # start on boot (ask first)
pm2 install pm2-logrotate                    # (ask first)
pm2 set pm2-logrotate:max_size 20M
```

## Core moves
- `cluster` mode with `instances: "max"` uses every core and allows `pm2 reload` with no dropped requests.
- Handle `SIGINT` in the app: stop accepting, finish requests, close DB, then `process.exit(0)`.
- `max_memory_restart` protects from slow leaks; still find the leak.
- Logs go to `~/.pm2/logs`; logrotate keeps them from filling the disk.
- `pm2 monit` gives live CPU and memory per process.
- Run PM2 as a deploy user, not root.
- On Windows servers, use `pm2-installer` or NSSM to run PM2 as a service.

## Pitfalls
- In-memory sessions or websockets break in cluster mode; use Redis for shared state.
- `pm2 save` forgotten after changes: the old process list returns after reboot.
- ESM apps with `ecosystem.config.js` fail; name it `.cjs`.
- `pm2 restart` drops connections; use `reload` in cluster mode.

## Done when
- [ ] App runs under PM2 from an ecosystem file in the repo.
- [ ] `pm2 startup` and `pm2 save` are done and the app survives a reboot.
- [ ] Log rotation is installed.
- [ ] `pm2 reload` deploys with no failed requests.
