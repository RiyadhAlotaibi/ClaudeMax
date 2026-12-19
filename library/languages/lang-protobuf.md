---
id: lang-protobuf
title: Protocol Buffers
category: languages
tags: [protobuf, proto3, grpc, buf, schema, serialization]
summary: Design proto3 schemas that evolve safely, lint and detect breaking changes with buf, and generate gRPC code for any language.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Protocol Buffers

**Use when:** defining messages and gRPC services shared between services or apps, or changing an existing `.proto` without breaking deployed clients.

## Quick start
```bash
# (ask first) brew install bufbuild/buf/buf   /   npm i -D @bufbuild/buf
buf config init
buf lint
buf format -w
buf breaking --against '.git#branch=main'
buf generate                       # uses buf.gen.yaml plugins
protoc --python_out=gen -I proto proto/shop/v1/order.proto   # classic protoc alternative
```

## Snippet
```protobuf
syntax = "proto3";

package shop.v1;

import "google/protobuf/timestamp.proto";

option go_package = "github.com/example/shop/gen/shop/v1;shopv1";

enum OrderStatus {
  ORDER_STATUS_UNSPECIFIED = 0;
  ORDER_STATUS_PENDING = 1;
  ORDER_STATUS_PAID = 2;
  ORDER_STATUS_SHIPPED = 3;
}

message Money {
  string currency_code = 1;   // ISO 4217, for example "SAR"
  int64 units = 2;            // whole units
  int32 nanos = 3;            // fraction, 0..999,999,999
}

message Order {
  reserved 4;                 // was: string coupon
  reserved "coupon";
  string id = 1;
  OrderStatus status = 2;
  Money total = 3;
  google.protobuf.Timestamp created_at = 5;
  optional string note = 6;   // explicit presence
  oneof delivery {
    string pickup_store_id = 7;
    string shipping_address_id = 8;
  }
}

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (GetOrderResponse);
}
message GetOrderRequest { string id = 1; }
message GetOrderResponse { Order order = 1; }
```

## Core moves
- Field numbers are the wire contract: never reuse or change them; `reserved` numbers and names when deleting fields.
- Numbers 1 to 15 take one byte; give them to the most frequent fields.
- Version packages (`shop.v1`) and directories to match; add `v2` only for real breaks.
- Enums start with a `_UNSPECIFIED = 0` value and prefix every value with the enum name.
- Use well-known types: `Timestamp`, `Duration`, `FieldMask`, `Struct`, wrappers when needed.
- Use `optional` when you must tell "not set" from the default (0, "", false).
- Each RPC gets its own request and response messages so they can grow independently.

## Pitfalls
- Changing a field type or number breaks old readers silently; `buf breaking` in CI prevents it.
- proto3 scalars without `optional` cannot express absence; a zero price and a missing price look the same.
- Floating point for money loses precision; use integer units (as above) or a decimal string.
- Renaming fields is wire-safe but breaks JSON mapping and generated code users.
- Large repeated fields in one message hit the default 4 MB gRPC message limit; stream instead.

## Done when
- [ ] `buf lint` and `buf format --diff --exit-code` pass.
- [ ] `buf breaking` against main reports nothing, or the break is intentional and versioned.
- [ ] Generated code compiles for every consumer language.
- [ ] Deleted fields are listed in `reserved`.
