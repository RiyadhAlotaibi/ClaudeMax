---
id: api-architecture-hexagonal
title: Clean and hexagonal architecture, monolith or microservices
category: backend
tags: [architecture, hexagonal, clean-architecture, modular-monolith, microservices, ddd]
summary: Structure backends as a modular monolith with ports and adapters, keep the domain framework-free, and split into services only with evidence.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Clean and hexagonal architecture, monolith or microservices

**Use when:** starting a backend that will grow, untangling a "service layer that does everything", or deciding whether to split into microservices.

## Quick start: Folder layout (modular monolith, hexagonal inside each module)
```text
src/
  modules/
    orders/
      domain/          Order.ts, OrderStatus.ts, errors.ts        (pure TS, no imports from frameworks)
      application/     PlaceOrder.ts, ports.ts                     (use cases + interfaces it needs)
      adapters/
        http/          orders.routes.ts                            (Express/Fastify/Nest controllers)
        db/            PgOrderRepository.ts                        (implements OrderRepository port)
        payments/      MoyasarGateway.ts                           (implements PaymentGateway port)
      index.ts         public API of the module, the only import other modules may use
    catalog/ ...
    billing/ ...
  shared/              logger, config, db client
```

## Ports and a use case
```ts
// application/ports.ts
export interface OrderRepository { byId(id: string): Promise<Order | null>; save(o: Order): Promise<void>; }
export interface PaymentGateway { charge(amountHalalas: number, ref: string): Promise<{ id: string; ok: boolean }>; }

// application/PlaceOrder.ts
export class PlaceOrder {
  constructor(private orders: OrderRepository, private pay: PaymentGateway, private clock: () => Date) {}
  async run(cmd: { cartId: string; customerId: string }) {
    const order = Order.fromCart(cmd.cartId, cmd.customerId, this.clock());   // domain rules live here
    const result = await this.pay.charge(order.total, order.id);
    order.markPaid(result.id);
    await this.orders.save(order);
    return order.id;
  }
}
// tests use in-memory fakes for both ports: fast, no DB, no network
```

## Monolith or microservices
- Start with a modular monolith: one deploy, one database, strict module boundaries (enforce with `dependency-cruiser` or ArchUnit).
- Split a module into a service only when you have evidence: it needs independent scaling, a separate team owns it, or it needs a different tech or release cadence.
- Each service owns its data; no shared tables. Communicate through APIs or events (see `api-event-driven-cqrs`).
- Microservices cost: distributed tracing, retries, eventual consistency, many pipelines. Budget for it before splitting.

## Core moves
- Dependencies point inward: adapters depend on application, application on domain, never the reverse.
- Domain objects enforce invariants (`order.markPaid()` throws if already cancelled); no anemic getters and setters only.
- Inject time, ids and I/O through ports so use cases are deterministic in tests.
- Modules talk through their `index.ts` or domain events, never by importing each other's internals or tables.
- Keep frameworks at the edge; swapping Express for Fastify touches only `adapters/http`.

## Pitfalls
- Generic repositories (`Repository<T>` with 30 methods) leak ORM concepts; define only the methods the use case needs.
- Layering a 5-endpoint CRUD app into 12 folders. Use the full structure where business rules are real.
- Microservices sharing one database: all the cost, none of the independence.

## Done when
- [ ] Domain and application code import nothing from web, ORM or SDK packages.
- [ ] Use cases have unit tests with fakes that run in milliseconds.
- [ ] A boundary check in CI blocks cross-module internal imports.
- [ ] Any decision to split a service is written as an ADR with the evidence.
