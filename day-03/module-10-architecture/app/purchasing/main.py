# Purchasing: suppliers, their contracts, purchase orders and deliveries. Plain code, no model.
# Run from the module folder: uv run python app/purchasing/main.py

import contextlib
import json
import re
import time
from contextvars import ContextVar
from pathlib import Path
from uuid import uuid4

import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.responses import PlainTextResponse
from mcp.server.mcpserver import MCPServer

DATA = Path(__file__).parents[2] / "data"
PORT = 8001

suppliers = json.loads((DATA / "suppliers.json").read_text())
orders = json.loads((DATA / "purchase_orders.json").read_text())
deliveries = json.loads((DATA / "deliveries.json").read_text())

tools = MCPServer("purchasing", log_level="WARNING")  # the same data, as tools for an agent


@contextlib.asynccontextmanager
async def lifespan(app):
    async with tools.session_manager.run():
        yield


app = FastAPI(title="Purchasing", lifespan=lifespan)
request_id = ContextVar("request_id", default="-")


@app.middleware("http")
async def trace(request, call_next):
    """Log every request with an ID that follows it from service to service."""
    request_id.set(request.headers.get("X-Request-Id") or uuid4().hex[:6])
    started = time.perf_counter()
    response = await call_next(request)
    took = f"{(time.perf_counter() - started) * 1000:.0f} ms"
    print(request_id.get(), "purchasing", request.method, request.url.path, response.status_code, took, flush=True)
    return response


def domain(email):
    return email.rsplit("@", 1)[-1].lower()


def simple(name):
    # "Hale Dairy Ltd." and "hale dairy" are the same supplier.
    return re.sub(r"\b(ltd|limited|plc)\b|[^a-z ]", "", name.lower()).strip()


@app.get("/suppliers")
def list_suppliers():
    return suppliers


@app.get("/suppliers/find")
def find_supplier(email: str = "", name: str = ""):
    """Find a supplier by the domain of their email address, or else by name."""
    for supplier in suppliers:
        if email and domain(email) == domain(supplier["email"]):
            return supplier
    for supplier in suppliers:
        # "Hale Dairy Accounts" and "Hale" both find Hale Dairy.
        if name and (simple(supplier["name"]) in simple(name) or simple(name) in simple(supplier["name"])):
            return supplier
    raise HTTPException(404, "No such supplier")


@app.get("/suppliers/{supplier_id}")
def get_supplier(supplier_id: str):
    for supplier in suppliers:
        if supplier["id"] == supplier_id:
            return supplier
    raise HTTPException(404, "No such supplier")


@app.get("/suppliers/{supplier_id}/contract", response_class=PlainTextResponse)
def get_contract(supplier_id: str):
    supplier = get_supplier(supplier_id)
    prices = "\n".join(
        f"- {code}: {item['description']}, £{item['price']:.2f}, VAT {item['vat_rate']}%"
        for code, item in supplier["items"].items()
    )
    terms = "\n".join(f"- {term}" for term in supplier["terms"])
    return (
        f"Contract between Larkspur Bakeries and {supplier['name']}\n\n"
        f"Payment: {supplier['payment_days']} days from the invoice date.\n\nPrices:\n{prices}\n\nTerms:\n{terms}\n"
    )


@app.get("/catalogue")
def catalogue():
    """What each supplier sells: names and item codes, without prices or bank details."""
    return [
        {
            "supplier": supplier["name"],
            "email": supplier["email"],
            "items": {code: item["description"] for code, item in supplier["items"].items()},
        }
        for supplier in suppliers
    ]


@app.get("/orders/{number}")
def get_order(number: str):
    """A purchase order, with everything delivered against it so far."""
    for order in orders:
        if order["number"] == number.upper():
            return {**order, "deliveries": [d for d in deliveries if d["order"] == order["number"]]}
    raise HTTPException(404, "No such order")


# The agent's view: three tools, read-only, and no bank details.
@tools.tool(name="find_supplier")
def find_supplier_tool(name: str) -> str:
    """Find a supplier by name. Returns their ID, email, phone and payment terms."""
    try:
        supplier = find_supplier(name=name)
    except HTTPException:
        return f"No supplier called {name}."
    return json.dumps({key: supplier[key] for key in ("id", "name", "email", "phone", "payment_days")})


@tools.tool(name="get_contract")
def get_contract_tool(supplier_id: str) -> str:
    """A supplier's contract with Larkspur: payment terms, agreed prices and terms."""
    try:
        return get_contract(supplier_id)
    except HTTPException:
        return f"No supplier with ID {supplier_id}."


@tools.tool(name="get_order")
def get_order_tool(number: str) -> str:
    """A purchase order (PO-...), with every delivery against it and any notes the bakery made."""
    try:
        return json.dumps(get_order(number))
    except HTTPException:
        return f"No order {number}."


app.mount("/mcp", tools.streamable_http_app(streamable_http_path="/"))

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=PORT, access_log=False)
