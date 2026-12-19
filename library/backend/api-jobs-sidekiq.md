---
id: api-jobs-sidekiq
title: Background jobs with Sidekiq
category: backend
tags: [sidekiq, ruby, rails, redis, active-job]
summary: Process Ruby and Rails background jobs with Sidekiq: queues with weights, retries, scheduled jobs, unique work and the web UI.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Background jobs with Sidekiq

**Use when:** a Rails or Ruby app needs fast, threaded background processing for mail, webhooks, imports and exports.

## Quick start
```bash
bundle add sidekiq   # (ask first)
```
```ruby
# config/application.rb
config.active_job.queue_adapter = :sidekiq

# config/sidekiq.yml
:concurrency: 10
:queues:
  - [critical, 6]
  - [default, 3]
  - [low, 1]

# config/initializers/sidekiq.rb
Sidekiq.configure_server { |c| c.redis = { url: ENV.fetch("REDIS_URL") } }
Sidekiq.configure_client { |c| c.redis = { url: ENV.fetch("REDIS_URL") } }
```
```ruby
# app/sidekiq/order_sync_job.rb
class OrderSyncJob
  include Sidekiq::Job
  sidekiq_options queue: :default, retry: 10, dead: true

  sidekiq_retry_in { |count, _ex| (count**4) + 15 + rand(10) * (count + 1) }

  def perform(order_id)
    order = Order.find(order_id)
    return if order.synced_at.present?   # idempotent
    ErpClient.push(order)
    order.update!(synced_at: Time.current)
  end
end

OrderSyncJob.perform_async(order.id)
OrderSyncJob.perform_in(10.minutes, order.id)
```
```ruby
# config/routes.rb, protect the dashboard
require "sidekiq/web"
authenticate :user, ->(u) { u.admin? } do
  mount Sidekiq::Web => "/sidekiq"
end
```
```bash
bundle exec sidekiq -C config/sidekiq.yml
```

## Core moves
- Arguments must be simple JSON types (ids, strings); never pass ActiveRecord objects.
- Use `after_commit` callbacks or `perform_async` after the transaction to avoid "record not found".
- Weighted queues keep critical work flowing; never use more than about 6 queues per process.
- Default retries take about 21 days with exponential backoff; lower `retry:` for time-sensitive work.
- Periodic jobs: `sidekiq-cron` gem with a `config/schedule.yml`, or Sidekiq Enterprise periodic jobs.
- Database pool size must be at least `concurrency` (`pool: <%= ENV.fetch("RAILS_MAX_THREADS", 10) %>`).
- Shut down with TSTP then TERM; Sidekiq waits 25 s for jobs to finish.

## Pitfalls
- Non-idempotent jobs plus automatic retries send duplicate emails or charges.
- Redis with eviction enabled drops jobs; set `noeviction`.
- Huge jobs (1 hour) block deploys. Split into batches of small jobs.

## Done when
- [ ] Web UI is mounted behind admin auth.
- [ ] Retries and the dead set are monitored and alerted.
- [ ] DB pool matches concurrency (no `ConnectionTimeoutError`).
- [ ] Jobs are idempotent and tested with `Sidekiq::Testing.inline!`.
