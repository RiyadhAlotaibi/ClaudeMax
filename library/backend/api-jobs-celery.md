---
id: api-jobs-celery
title: Background jobs with Celery
category: backend
tags: [celery, python, django, redis, rabbitmq]
summary: Run Python background tasks with Celery on Redis or RabbitMQ: retries, acks late, beat schedules, routing and monitoring with Flower.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Background jobs with Celery

**Use when:** a Django, Flask or FastAPI app needs async work: emails, reports, image processing, syncing with Salla or ERP systems.

## Quick start
```bash
pip install "celery[redis]" flower   # (ask first)
```
```python
# proj/celery.py
import os
from celery import Celery
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "proj.settings")
app = Celery("proj")
app.config_from_object("django.conf:settings", namespace="CELERY")
app.autodiscover_tasks()

# settings.py
CELERY_BROKER_URL = "redis://localhost:6379/0"
CELERY_RESULT_BACKEND = None          # skip results unless you read them
CELERY_TASK_ACKS_LATE = True          # redeliver if the worker dies mid-task
CELERY_WORKER_PREFETCH_MULTIPLIER = 1
CELERY_TASK_TIME_LIMIT = 300
CELERY_TIMEZONE = "Asia/Riyadh"
CELERY_BEAT_SCHEDULE = {
    "nightly-invoices": {"task": "billing.tasks.send_invoices", "schedule": crontab(hour=2, minute=0)},
}
```
```python
# billing/tasks.py
from celery import shared_task
@shared_task(bind=True, autoretry_for=(ConnectionError, TimeoutError),
             retry_backoff=True, retry_backoff_max=600, retry_jitter=True, max_retries=6)
def send_invoice(self, invoice_id: int):
    invoice = Invoice.objects.get(pk=invoice_id)
    if invoice.sent_at:        # idempotent guard
        return
    mailer.send(invoice)
    invoice.mark_sent()
```
```python
# enqueue after the DB commit
from django.db import transaction
transaction.on_commit(lambda: send_invoice.delay(invoice.id))
```
```bash
celery -A proj worker -l info -Q default,emails -c 8
celery -A proj beat -l info
celery -A proj flower --port=5555
```

## Core moves
- Pass primary keys, not model instances; tasks reload from the DB.
- `transaction.on_commit` avoids tasks that run before the row exists.
- Route slow tasks to their own queue (`task_routes = {"media.*": {"queue": "media"}}`) so emails are never stuck behind video encoding.
- `acks_late` plus idempotent tasks gives at-least-once delivery that is safe.
- Exactly one `beat` process; run it as its own deployment.
- Monitor with Flower behind auth, or export metrics with `celery-exporter` to Prometheus.

## Pitfalls
- Default pickle serializer is unsafe; keep `task_serializer = "json"`.
- Redis visibility timeout (1 h default) shorter than a long task causes duplicate runs. Raise it or use RabbitMQ.
- Calling `.get()` on a result inside a task deadlocks workers.

## Done when
- [ ] Killing a worker requeues its task.
- [ ] Flower shows no tasks stuck in reserved.
- [ ] Beat schedule fires once, in Riyadh time.
- [ ] Tasks are safe to run twice.
