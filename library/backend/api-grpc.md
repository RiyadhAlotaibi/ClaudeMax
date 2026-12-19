---
id: api-grpc
title: gRPC services
category: backend
tags: [grpc, protobuf, buf, microservices, streaming]
summary: Define services in Protocol Buffers, generate code with Buf, and run fast typed service-to-service calls with deadlines and streaming.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# gRPC services

**Use when:** internal services call each other at high volume and you want strict contracts, binary speed and streaming. For browsers use Connect or gRPC-Web.

## Quick start
```proto
// proto/shop/v1/order.proto
syntax = "proto3";
package shop.v1;
option go_package = "example.com/shop/gen/shop/v1;shopv1";

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
  rpc WatchOrders(WatchOrdersRequest) returns (stream Order);
}
message GetOrderRequest { string id = 1; }
message WatchOrdersRequest { string store_id = 1; }
message Order { string id = 1; int64 total_halalas = 2; string status = 3; }
```
```yaml
# buf.gen.yaml
version: v2
plugins:
  - remote: buf.build/protocolbuffers/go
    out: gen
    opt: paths=source_relative
  - remote: buf.build/connectrpc/go
    out: gen
    opt: paths=source_relative
```
```bash
buf lint && buf breaking --against '.git#branch=main' && buf generate
grpcurl -plaintext -d '{"id":"ord_1"}' localhost:8080 shop.v1.OrderService/GetOrder
```

## Core moves
- Version packages (`shop.v1`) and never reuse or renumber field tags; mark removed ones `reserved 4;`.
- Always set a deadline on the client (`context.WithTimeout(ctx, 2*time.Second)`); propagate it downstream.
- Map errors to gRPC codes: `NotFound`, `InvalidArgument`, `FailedPrecondition`, `Unavailable` (retryable), `PermissionDenied`.
- Use server streaming for live feeds, client streaming for uploads, bidirectional only when truly needed.
- Turn on health checking (`grpc.health.v1`) and reflection in non-production for `grpcurl`.
- Use Connect (connectrpc.com) when you need the same service from browsers with plain HTTP/JSON.

## Pitfalls
- Changing a field type in place silently corrupts old clients. Add a new field number instead.
- Missing deadlines cause stuck calls to pile up under load.
- L4 load balancers pin long-lived HTTP/2 connections to one pod; use client-side balancing or an L7 proxy (Envoy).
- Messages over the default 4 MB limit fail; stream large payloads or use object storage.

## Done when
- [ ] `buf lint` and `buf breaking` pass in CI.
- [ ] Every client call has a deadline and retries only on `Unavailable`.
- [ ] Health endpoint answers `SERVING`.
- [ ] Generated code is reproducible from `buf generate`.
