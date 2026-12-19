---
id: api-laravel
title: Laravel
category: backend
tags: [laravel, php, eloquent, sanctum, queues]
summary: Build Laravel APIs with Eloquent, form requests, API resources, Sanctum auth, policies, queues and Arabic localization.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Laravel

**Use when:** you want a productive PHP framework with everything built in, common for Saudi agencies, stores and dashboards.

## Quick start
```bash
composer create-project laravel/laravel shop-api && cd shop-api   # (ask first)
php artisan install:api                     # Sanctum + routes/api.php
php artisan make:model Order -mfc --api --requests --policy
php artisan make:resource OrderResource
```
```php
// app/Http/Requests/StoreOrderRequest.php
public function rules(): array {
    return [
        'items' => ['required', 'array', 'min:1'],
        'items.*.sku' => ['required', 'string', 'exists:products,sku'],
        'items.*.qty' => ['required', 'integer', 'min:1', 'max:100'],
        'phone' => ['required', 'regex:/^\+9665\d{8}$/'],
    ];
}

// app/Http/Controllers/OrderController.php
public function index(Request $request) {
    return OrderResource::collection(
        $request->user()->orders()->with('items')->latest()->cursorPaginate(20)
    );
}
public function store(StoreOrderRequest $request, PlaceOrder $placeOrder) {
    $order = $placeOrder->handle($request->user(), $request->validated());
    return (new OrderResource($order))->response()->setStatusCode(201);
}
public function show(Order $order) {
    $this->authorize('view', $order);           // OrderPolicy@view
    return new OrderResource($order->load('items'));
}

// routes/api.php
Route::middleware(['auth:sanctum', 'throttle:api'])->prefix('v1')->group(function () {
    Route::apiResource('orders', OrderController::class)->only(['index', 'store', 'show']);
});
```
```php
// queues: php artisan make:job SendOrderConfirmation
SendOrderConfirmation::dispatch($order->id)->afterCommit()->onQueue('emails');
```
```bash
php artisan migrate && php artisan test
php artisan queue:work --queue=emails,default --tries=5 --backoff=30
php artisan config:cache && php artisan route:cache && php artisan view:cache   # production
```

## Core moves
- Form Requests for validation, API Resources for output shape, Policies for authorization: thin controllers.
- `$fillable` on models or always pass `$request->validated()`; never `Order::create($request->all())`.
- Eager load with `with()` and enable `Model::preventLazyLoading(! app()->isProduction())` to catch N+1 in development.
- Sanctum: SPA cookie auth for your frontend, personal access tokens for mobile apps.
- Rate limits in `AppServiceProvider`: `RateLimiter::for('api', fn ($r) => Limit::perMinute(60)->by($r->user()?->id ?: $r->ip()));`.
- Localization: `composer require laravel-lang/common --dev` (ask first) then `php artisan lang:add ar` for `lang/ar/validation.php`; set `APP_LOCALE=ar`, keep `APP_TIMEZONE=UTC` and convert to `Asia/Riyadh` in output.
- Supervisor or Laravel Horizon (Redis) to keep queue workers alive.

## Pitfalls
- `APP_DEBUG=true` in production leaks environment variables on error pages.
- Running `queue:work` without restarting after deploys keeps old code; run `php artisan queue:restart`.
- Storing money as `float`; use integer halalas or `decimal(12,2)` with casts.

## Done when
- [ ] `APP_DEBUG=false`, config and routes cached in production.
- [ ] Feature tests cover auth, validation and policy denials.
- [ ] No lazy loading violations in development logs.
- [ ] Queue workers supervised and restarted on deploy.
