---
id: api-fastapi
title: FastAPI
category: backend
tags: [fastapi, python, pydantic, async, sqlalchemy]
summary: Build typed async Python APIs with FastAPI, Pydantic v2 models, dependency injection, SQLAlchemy 2 async and automatic OpenAPI docs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# FastAPI

**Use when:** you want a fast Python API with automatic validation and docs, ideal for ML and AI services, mobile backends and microservices.

## Quick start
```bash
pip install "fastapi[standard]" "sqlalchemy[asyncio]" asyncpg pydantic-settings   # (ask first)
fastapi dev app/main.py        # reload + docs at http://127.0.0.1:8000/docs
```
```python
# app/main.py
from typing import Annotated
from fastapi import FastAPI, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

engine = create_async_engine(settings.database_url, pool_size=10, max_overflow=5)
SessionLocal = async_sessionmaker(engine, expire_on_commit=False)

async def get_db():
    async with SessionLocal() as session:
        yield session

DB = Annotated[AsyncSession, Depends(get_db)]
CurrentUser = Annotated[User, Depends(get_current_user)]

class OrderItem(BaseModel):
    sku: str
    qty: int = Field(ge=1, le=100)

class OrderIn(BaseModel):
    items: list[OrderItem] = Field(min_length=1)

class OrderOut(BaseModel):
    id: str
    status: str
    total_halalas: int
    model_config = {"from_attributes": True}

app = FastAPI(title="Shop API", version="1.0.0")

@app.post("/v1/orders", response_model=OrderOut, status_code=status.HTTP_201_CREATED)
async def create_order(body: OrderIn, db: DB, user: CurrentUser):
    order = await orders_service.create(db, user.id, body.items)
    await db.commit()
    return order

@app.get("/v1/orders/{order_id}", response_model=OrderOut)
async def get_order(order_id: str, db: DB, user: CurrentUser):
    order = await db.get(Order, order_id)
    if not order or order.customer_id != user.id:
        raise HTTPException(status_code=404, detail="Order not found")
    return order
```
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4 --proxy-headers   # production
```

## Core moves
- `response_model` filters output, so internal fields never leak.
- Dependencies (`Depends`) for DB sessions, auth, tenant and pagination; override them in tests with `app.dependency_overrides`.
- Use `async def` with async drivers (asyncpg, httpx); plain `def` routes run in a thread pool for blocking libraries.
- Alembic for migrations: `alembic revision --autogenerate -m "orders"` then `alembic upgrade head`.
- Lifespan handler (`@asynccontextmanager async def lifespan(app)`) to open and close pools.
- Tests with `httpx.AsyncClient(transport=ASGITransport(app=app), base_url="http://test")`.
- Background jobs: Celery, arq or Dramatiq; FastAPI `BackgroundTasks` only for tiny fire-and-forget work.

## Pitfalls
- Calling blocking code (`requests`, sync DB) inside `async def` freezes the event loop.
- Returning ORM objects without `response_model` exposes every column.
- One global session shared across requests; always yield a session per request.

## Done when
- [ ] `/docs` lists every route with request and response schemas.
- [ ] Tests override auth and DB dependencies.
- [ ] No blocking calls in async routes.
- [ ] Alembic migrations run in CI against a real Postgres.
