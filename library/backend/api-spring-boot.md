---
id: api-spring-boot
title: Spring Boot
category: backend
tags: [spring-boot, java, kotlin, jpa, spring-security]
summary: Build Java or Kotlin REST services with Spring Boot 3, validation, ProblemDetail errors, JPA, Spring Security JWT and Testcontainers.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Spring Boot

**Use when:** an enterprise, bank or government integration expects Java, or you need a mature ecosystem with strong typing and tooling.

## Quick start
```bash
curl https://start.spring.io/starter.zip -d type=gradle-project -d language=java -d javaVersion=21 \
  -d dependencies=web,validation,data-jpa,postgresql,security,oauth2-resource-server,actuator,flyway \
  -d name=shop-api -o shop-api.zip && unzip shop-api.zip -d shop-api   # (ask first)
./gradlew bootRun
```
```java
public record CreateOrderRequest(@NotEmpty List<@Valid Item> items) {
  public record Item(@NotBlank String sku, @Min(1) @Max(100) int qty) {}
}
public record OrderResponse(String id, String status, long totalHalalas) {}

@RestController
@RequestMapping("/v1/orders")
class OrderController {
  private final OrderService orders;
  OrderController(OrderService orders) { this.orders = orders; }

  @PostMapping
  ResponseEntity<OrderResponse> create(@Valid @RequestBody CreateOrderRequest req, @AuthenticationPrincipal Jwt jwt) {
    var order = orders.create(jwt.getSubject(), req);
    return ResponseEntity.created(URI.create("/v1/orders/" + order.id())).body(order);
  }

  @GetMapping("/{id}")
  OrderResponse get(@PathVariable String id, @AuthenticationPrincipal Jwt jwt) {
    return orders.findForCustomer(id, jwt.getSubject())
      .orElseThrow(() -> new ErrorResponseException(HttpStatus.NOT_FOUND));
  }
}

@Configuration
class SecurityConfig {
  @Bean SecurityFilterChain api(HttpSecurity http) throws Exception {
    return http.csrf(c -> c.disable())   // stateless bearer-token API
      .authorizeHttpRequests(a -> a.requestMatchers("/actuator/health").permitAll().anyRequest().authenticated())
      .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
      .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
      .build();
  }
}
```
```yaml
# application.yml
spring:
  mvc.problemdetails.enabled: true          # RFC 9457 errors
  jpa.open-in-view: false
  security.oauth2.resourceserver.jwt.issuer-uri: https://auth.example.sa
  threads.virtual.enabled: true             # Java 21 virtual threads
management.endpoints.web.exposure.include: health,info,prometheus
```

## Core moves
- Records for DTOs, never expose JPA entities directly from controllers.
- `spring.jpa.open-in-view=false` and fetch joins or `@EntityGraph` to avoid lazy loading surprises.
- Flyway migrations in `db/migration/V1__orders.sql`; `ddl-auto=validate` in production.
- `@ControllerAdvice` with `ProblemDetail` to map domain exceptions to problem+json.
- Testcontainers for integration tests: `@ServiceConnection PostgreSQLContainer<?> pg = new PostgreSQLContainer<>("postgres:17")`.
- Actuator health and Prometheus metrics, with only safe endpoints exposed.
- Build images without a Dockerfile: `./gradlew bootBuildImage`.

## Pitfalls
- `ddl-auto=update` in production drifts the schema unpredictably.
- Exposing all actuator endpoints (`/actuator/env`, `/heapdump`) leaks secrets.
- Transactions on private methods do nothing; `@Transactional` works on public methods called from another bean.

## Done when
- [ ] Validation errors return problem+json with field details.
- [ ] Integration tests run against Testcontainers Postgres.
- [ ] Only health, info and prometheus actuator endpoints are exposed.
- [ ] Flyway owns the schema, `ddl-auto=validate`.
