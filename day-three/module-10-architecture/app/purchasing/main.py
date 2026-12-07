# Purchasing: suppliers, their contracts, purchase orders and deliveries. Plain code, no model.
# Run from the module folder: uv run python app/purchasing/main.py

import json
import re
from pathlib import Path

import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.responses import PlainTextResponse

DATA = Path(__file__).parents[2] / "data"
PORT = 8001

suppliers = json.loads((DATA / "suppliers.json").read_text())
orders = json.loads((DATA / "purchase_orders.json").read_text())
deliveries = json.loads((DATA / "deliveries.json").read_text())

app = FastAPI(title="Purchasing")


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
        if name and simple(supplier["name"]) in simple(name):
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


if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=PORT)
