---
id: api-realtime-websockets-sse
title: Realtime with WebSockets and Server-Sent Events
category: backend
tags: [websockets, sse, realtime, pubsub, redis]
summary: Push live updates to clients with SSE for one-way feeds or WebSockets for two-way chat, scaled across servers with Redis pub/sub.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Realtime with WebSockets and Server-Sent Events

**Use when:** clients need live order status, notifications, dashboards (SSE) or chat, collaboration and games (WebSockets).

## Quick start: Pick one
- **SSE**: server to client only, plain HTTP, auto-reconnect with `Last-Event-ID`, works through most proxies. Default choice for feeds.
- **WebSockets**: full duplex, lower overhead per message, needs sticky handling and its own auth.

## SSE in Node
```ts
app.get('/events', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no', // stop nginx buffering
  });
  const send = (id: string, event: string, data: unknown) =>
    res.write(`id: ${id}\nevent: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  const ping = setInterval(() => res.write(': ping\n\n'), 25_000);
  const unsub = bus.subscribe(req.user.id, (e) => send(e.id, e.type, e.payload));
  req.on('close', () => { clearInterval(ping); unsub(); });
});
```
```js
const es = new EventSource('/events', { withCredentials: true });
es.addEventListener('order.updated', (e) => render(JSON.parse(e.data)));
```

## WebSockets with ws
```ts
import { WebSocketServer } from 'ws';
const wss = new WebSocketServer({ noServer: true, maxPayload: 64 * 1024 });
server.on('upgrade', async (req, socket, head) => {
  const user = await authFromCookie(req.headers.cookie);
  if (!user || !allowedOrigins.includes(req.headers.origin!)) return socket.destroy();
  wss.handleUpgrade(req, socket, head, (ws) => wss.emit('connection', ws, user));
});
wss.on('connection', (ws, user) => {
  ws.on('message', (raw) => handle(user, JSON.parse(raw.toString())));
});
```

## Core moves
- Fan out across instances with Redis pub/sub or NATS; each server only pushes to its own sockets.
- Authenticate on connect (cookie or short-lived token) and check `Origin` to block cross-site WebSocket hijacking.
- Heartbeat every 25 to 30 s; proxies drop idle connections at 60 s.
- Validate every inbound message with a schema (zod) and rate limit per connection.
- Send ids with events so clients can resume and dedupe after reconnect.

## Pitfalls
- HTTP/1.1 browsers allow 6 connections per origin; many SSE tabs exhaust it. Serve SSE over HTTP/2.
- Tokens in the WebSocket URL end up in logs. Prefer cookies or a one-time ticket.
- Holding state only in memory loses it on deploy. Persist and replay from a store.

## Done when
- [ ] Reconnect after server restart resumes without lost events.
- [ ] Two server instances both deliver events (pub/sub verified).
- [ ] Unauthenticated and wrong-origin connections are rejected.
- [ ] Idle connections survive the load balancer timeout thanks to heartbeats.
