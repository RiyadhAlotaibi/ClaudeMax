---
id: api-nestjs
title: NestJS
category: backend
tags: [nestjs, typescript, dependency-injection, modules, swagger]
summary: Build structured TypeScript backends with NestJS modules, DI, validation pipes, guards, Swagger docs and e2e tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# NestJS

**Use when:** a team wants an opinionated, Angular-style structure with dependency injection for a large Node backend.

## Quick start
```bash
npx @nestjs/cli new shop-api && cd shop-api   # (ask first)
npm i @nestjs/swagger class-validator class-transformer @nestjs/config   # (ask first)
npx nest g resource orders
```
```ts
// main.ts
const app = await NestFactory.create(AppModule, { bufferLogs: true });
app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
app.enableShutdownHooks();
SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, new DocumentBuilder().setTitle('Shop API').addBearerAuth().build()));
await app.listen(3000);
```
```ts
// orders/dto/create-order.dto.ts
export class CreateOrderItemDto { @IsString() sku!: string; @IsInt() @Min(1) qty!: number; }
export class CreateOrderDto { @ValidateNested({ each: true }) @Type(() => CreateOrderItemDto) @ArrayMinSize(1) items!: CreateOrderItemDto[]; }

// orders/orders.controller.ts
@ApiTags('orders') @ApiBearerAuth()
@Controller({ path: 'orders', version: '1' })
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}
  @Post() @Roles('customer')
  create(@Body() dto: CreateOrderDto, @CurrentUser() user: User) { return this.orders.create(user.id, dto); }
  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: User) { return this.orders.findForUser(id, user); }
}

// orders/orders.module.ts
@Module({ imports: [DatabaseModule], controllers: [OrdersController], providers: [OrdersService, { provide: PAYMENT_GATEWAY, useClass: MoyasarGateway }], exports: [OrdersService] })
export class OrdersModule {}
```

## Core moves
- One module per bounded context; export only the providers other modules need.
- `ValidationPipe` with `whitelist` and `forbidNonWhitelisted` drops or rejects unknown fields (mass assignment protection).
- Guards for auth and roles, interceptors for logging and response mapping, exception filters for problem+json.
- Inject interfaces through tokens (`PAYMENT_GATEWAY`) to swap implementations in tests.
- `@nestjs/config` with a validation schema; `@nestjs/terminus` for health checks; `@nestjs/bullmq` for queues.
- Switch to the Fastify adapter (`@nestjs/platform-fastify`) for more throughput.
- E2E tests: `Test.createTestingModule({ imports: [AppModule] }).overrideProvider(PAYMENT_GATEWAY).useValue(fake)`.

## Pitfalls
- Circular module imports; fix the design or use `forwardRef` as a last resort.
- Request-scoped providers make the whole chain request-scoped and slow; prefer singletons with `AsyncLocalStorage` (nestjs-cls).
- Fat controllers with business logic; keep logic in services or use-case classes.

## Done when
- [ ] Global validation rejects unknown fields.
- [ ] Swagger at `/docs` reflects DTOs and auth.
- [ ] Every module has unit tests and the app has e2e tests with overridden external providers.
- [ ] `enableShutdownHooks` closes connections on SIGTERM.
