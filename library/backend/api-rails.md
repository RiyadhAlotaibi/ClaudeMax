---
id: api-rails
title: Ruby on Rails API
category: backend
tags: [rails, ruby, active-record, api-mode, rspec]
summary: Build Rails 8 API-mode backends with Active Record, strong params, Pundit authorization, Solid Queue jobs and request specs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Ruby on Rails API

**Use when:** a small team needs to ship a full product backend fast with strong conventions, migrations and background jobs built in.

## Quick start
```bash
rails new shop_api --api -d postgresql && cd shop_api   # (ask first)
bundle add pundit rack-attack                          # (ask first)
bin/rails g model Order customer:references status:string total_halalas:integer
bin/rails g controller api/v1/orders
bin/rails db:create db:migrate
```
```ruby
# config/routes.rb
namespace :api do
  namespace :v1 do
    resources :orders, only: %i[index show create]
  end
end

# app/controllers/api/v1/orders_controller.rb
class Api::V1::OrdersController < ApplicationController
  before_action :authenticate_user!
  def index
    orders = policy_scope(Order).includes(:items).order(created_at: :desc).limit(20)
    render json: orders.as_json(only: %i[id status total_halalas created_at])
  end
  def show
    order = Order.find(params[:id]); authorize order
    render json: order
  end
  def create
    order = PlaceOrder.call(user: current_user, items: order_params[:items])
    render json: order, status: :created, location: api_v1_order_url(order)
  end
  private
  def order_params = params.require(:order).permit(items: %i[sku qty])
end

# app/policies/order_policy.rb
class OrderPolicy < ApplicationPolicy
  def show? = record.customer_id == user.id || user.admin?
  class Scope < ApplicationPolicy::Scope
    def resolve = user.admin? ? scope.all : scope.where(customer_id: user.id)
  end
end
```
```ruby
# background job (Solid Queue is the Rails 8 default; Sidekiq also works)
class OrderConfirmationJob < ApplicationJob
  queue_as :default
  retry_on Net::OpenTimeout, wait: :polynomially_longer, attempts: 5
  def perform(order_id) = OrderMailer.confirmation(Order.find(order_id)).deliver_now
end
OrderConfirmationJob.perform_later(order.id)
```

## Core moves
- Strong params (`permit`) on every write; never `Order.create(params)`.
- `includes` to avoid N+1; add the `bullet` gem in development to detect them.
- Pundit `verify_authorized` and `verify_policy_scoped` after actions to make missing checks fail loudly.
- Rails 8 defaults: Solid Queue, Solid Cache, Solid Cable on the database; Kamal 2 for deploys.
- `rack-attack` for throttling login and OTP endpoints.
- Request specs with RSpec (`get "/api/v1/orders", headers: auth_headers`) test the real stack.
- `config.time_zone = "Riyadh"` and `config.i18n.available_locales = %i[ar en]`.

## Pitfalls
- Callbacks (`after_save`) that send emails or call APIs; move side effects to service objects or jobs.
- Migrations that lock big tables; use `algorithm: :concurrently` for indexes and the `strong_migrations` gem.
- Serializing whole models with `render json: order` leaks columns; whitelist fields or use a serializer.

## Done when
- [ ] Every controller action is authorized or explicitly skipped.
- [ ] Request specs cover success, 401, 403/404 and 422.
- [ ] Jobs run in a separate process with retries.
- [ ] `bin/rails db:migrate` is safe on production-sized tables.
