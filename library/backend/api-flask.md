---
id: api-flask
title: Flask
category: backend
tags: [flask, python, blueprints, sqlalchemy, marshmallow]
summary: Build small to medium Python APIs with Flask's app factory, blueprints, SQLAlchemy, validation, secure config and gunicorn.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Flask

**Use when:** you need a lightweight Python service, an internal tool, or you are maintaining an existing Flask codebase.

## Quick start
```bash
pip install flask flask-sqlalchemy flask-migrate pydantic gunicorn   # (ask first)
```
```python
# app/__init__.py, the app factory
from flask import Flask, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
db = SQLAlchemy(); migrate = Migrate()

def create_app(config: str = "app.config.Prod") -> Flask:
    app = Flask(__name__)
    app.config.from_object(config)
    db.init_app(app); migrate.init_app(app, db)
    from .orders import bp as orders_bp
    app.register_blueprint(orders_bp, url_prefix="/v1/orders")

    @app.errorhandler(404)
    def not_found(e):
        return jsonify(type="about:blank", title="Not found", status=404), 404

    @app.errorhandler(Exception)
    def unhandled(e):
        app.logger.exception("unhandled")
        return jsonify(title="Something went wrong", status=500), 500
    return app
```
```python
# app/orders.py
from flask import Blueprint, request, jsonify, g, abort
from pydantic import BaseModel, Field, ValidationError
bp = Blueprint("orders", __name__)

class OrderIn(BaseModel):
    items: list[dict] = Field(min_length=1)

@bp.post("")
@login_required
def create():
    try:
        body = OrderIn.model_validate(request.get_json(force=True))
    except ValidationError as e:
        return jsonify(title="Invalid fields", status=422, errors=e.errors()), 422
    order = Order(customer_id=g.user.id, items=body.items)
    db.session.add(order); db.session.commit()
    return jsonify(id=order.id), 201

@bp.get("/<order_id>")
@login_required
def show(order_id):
    order = db.session.scalar(db.select(Order).filter_by(id=order_id, customer_id=g.user.id)) or abort(404)
    return jsonify(id=order.id, status=order.status)
```
```bash
flask --app app:create_app db init && flask --app app:create_app db migrate -m "orders" && flask --app app:create_app db upgrade
gunicorn "app:create_app()" -w 4 -b 0.0.0.0:8000 --access-logfile -
```

## Core moves
- App factory plus blueprints keeps tests isolated: `create_app("app.config.Test")` per test.
- Config from environment; `SECRET_KEY`, `SESSION_COOKIE_SECURE=True`, `SESSION_COOKIE_HTTPONLY=True`, `SESSION_COOKIE_SAMESITE="Lax"`.
- Validate input with Pydantic or marshmallow; never trust `request.json` shape.
- `flask-limiter` for rate limits, `flask-talisman` for security headers and HTTPS, `flask-cors` with an allowlist.
- Use `app.test_client()` in pytest fixtures.
- Need async and auto docs? Consider FastAPI; need an admin and ORM conventions? Consider Django.

## Pitfalls
- `app.run(debug=True)` in production exposes the Werkzeug debugger, which allows remote code execution. Use gunicorn.
- Circular imports from a global `app`; the factory pattern avoids them.
- Forgetting `db.session.rollback()` after errors leaves the session broken; Flask-SQLAlchemy cleans up per request, but custom scripts must handle it.

## Done when
- [ ] Runs under gunicorn with debug off.
- [ ] Every route validates input and scopes data by user.
- [ ] Security headers, CORS allowlist and rate limits are on.
- [ ] pytest suite uses the app factory with a test config.
