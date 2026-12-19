---
id: db-sqlalchemy
title: SQLAlchemy and Alembic
category: databases
tags: [sqlalchemy, alembic, python, orm, fastapi, asyncio]
summary: Write SQLAlchemy 2.0 style models and queries, manage sessions and pools, avoid N+1 and migrate with Alembic.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SQLAlchemy and Alembic

**Use when:** a Python backend (FastAPI, Flask, scripts, data jobs) talks to a relational
database and needs typed models, sessions and versioned migrations.

## Quick start
```bash
pip install "sqlalchemy>=2" "psycopg[binary]" alembic      # (ask first)
```
```python
from datetime import datetime
from sqlalchemy import create_engine, ForeignKey, String, select, func
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship, Session, selectinload

class Base(DeclarativeBase): pass

class Customer(Base):
    __tablename__ = "customer"
    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True)
    orders: Mapped[list["Order"]] = relationship(back_populates="customer", lazy="raise")

class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customer.id"), index=True)
    created_at: Mapped[datetime] = mapped_column(server_default=func.now())
    customer: Mapped[Customer] = relationship(back_populates="orders")

engine = create_engine("postgresql+psycopg://app@localhost/shop",
                       pool_size=5, max_overflow=10, pool_pre_ping=True)
with Session(engine) as s, s.begin():
    rows = s.scalars(select(Customer).options(selectinload(Customer.orders)).limit(20)).all()
```

## Core moves
- Use 2.0 style everywhere: `select()`, `session.scalars()`, `Mapped[...]` annotations.
- One session per request or unit of work; `with Session(engine) as s, s.begin():` commits or
  rolls back automatically.
- `lazy="raise"` on relationships turns hidden N+1 queries into errors; load explicitly with
  `selectinload` (collections) or `joinedload` (single objects).
- Async: `create_async_engine("postgresql+asyncpg://...")` and
  `async_sessionmaker(engine, expire_on_commit=False)`.
- Bulk work: `session.execute(insert(Order), list_of_dicts)` uses executemany batching.
- Alembic: `alembic init migrations`, set `target_metadata = Base.metadata` in `env.py`, then
  `alembic revision --autogenerate -m "add orders"` and `alembic upgrade head` (ask first).
- Turn on `echo=True` while developing to see the SQL.

## Pitfalls
- Autogenerate does not detect renames (it emits drop plus add) and can miss some constraint
  or server default changes; read every revision before applying.
- Accessing attributes after commit triggers reloads; in async code that raises, so set
  `expire_on_commit=False`.
- Sharing a Session across threads or tasks corrupts state; sessions are not thread safe.
- Building SQL with f-strings in `text()` invites injection; use `text("... :id").bindparams(id=x)`.

## Done when
- [ ] Models use `Mapped` typing and relationships set an explicit loading strategy.
- [ ] Sessions are scoped per request with commit or rollback guaranteed.
- [ ] Alembic history applies cleanly to an empty database in CI.
- [ ] Query logs for main endpoints show no N+1 patterns.
