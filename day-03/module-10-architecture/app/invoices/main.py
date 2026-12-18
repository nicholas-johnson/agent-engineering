# Invoices: reads the inbox, decides what to do with each message, and keeps the ledger. Plain code, no model.
# Run from the module folder: uv run python app/invoices/main.py (purchasing must be running too)

import contextlib
import email
import json
import threading
import time
from contextvars import ContextVar
from datetime import datetime
from email.utils import parseaddr, parsedate_to_datetime
from pathlib import Path
from uuid import uuid4

import httpx
import uvicorn
from fastapi import BackgroundTasks, FastAPI, Header, HTTPException
from mcp.server.mcpserver import MCPServer

import matching

DATA = Path(__file__).parents[2] / "data"
INBOX = DATA / "inbox"
OUTPUT = Path(__file__).parents[1] / "output"
STATE = OUTPUT / "invoices.json"
PORT = 8002
PURCHASING = "http://127.0.0.1:8001"
EXTRACTION = "http://127.0.0.1:8003"

ledger = json.loads((DATA / "ledger.json").read_text())
messages = json.loads(STATE.read_text()) if STATE.exists() else {}
working = threading.Lock()
tools = MCPServer("invoices", log_level="WARNING")


@contextlib.asynccontextmanager
async def lifespan(app):
    async with tools.session_manager.run():
        yield


app = FastAPI(title="Invoices", lifespan=lifespan)
request_id = ContextVar("request_id", default="-")


@app.middleware("http")
async def trace(request, call_next):
    """Log every request with an ID that follows it from service to service."""
    request_id.set(request.headers.get("X-Request-Id") or uuid4().hex[:6])
    started = time.perf_counter()
    response = await call_next(request)
    took = f"{(time.perf_counter() - started) * 1000:.0f} ms"
    print(request_id.get(), "invoices  ", request.method, request.url.path, response.status_code, took, flush=True)
    return response


def pass_request_id(request):
    request.headers["X-Request-Id"] = request_id.get()


# Purchasing answers in milliseconds; a model call takes seconds, so extraction gets longer.
purchasing = httpx.Client(base_url=PURCHASING, timeout=5, event_hooks={"request": [pass_request_id]})
extraction = httpx.Client(base_url=EXTRACTION, timeout=60, event_hooks={"request": [pass_request_id]})


def save():
    OUTPUT.mkdir(exist_ok=True)
    STATE.write_text(json.dumps(messages, indent=2))


def ask_purchasing(path, **params):
    response = purchasing.get(path, params=params)
    if response.status_code == 404:
        return None
    response.raise_for_status()
    return response.json()


def envelope(path):
    """Who sent a message, when, and what it says."""
    text = path.read_text()
    if path.suffix == ".json":
        message = json.loads(text)
        return {"received": message["received"], "from": message["from"],
                "subject": f"E-invoice {message['invoice']['number']}", "text": text}
    headers = email.message_from_string(text)
    return {"received": parsedate_to_datetime(headers["Date"]).isoformat(timespec="minutes"),
            "from": parseaddr(headers["From"])[1], "subject": headers["Subject"], "text": text}


def read(message):
    """Turn a message into a kind and its fields. E-invoices are already structured; emails need a model."""
    if message["file"].endswith(".json"):
        return "invoice", json.loads(message["text"])["invoice"]
    response = extraction.post("/extract", json={"text": message["text"]})
    response.raise_for_status()
    fields = response.json()
    return fields.pop("kind"), fields


def earlier_than(message):
    return [other for other in messages.values() if other["id"] < message["id"] and other.get("fields")]


def decide_invoice(message):
    fields, supplier = message["fields"], message["supplier"]
    supplier = ask_purchasing(f"/suppliers/{supplier}") if supplier else None
    order = ask_purchasing(f"/orders/{fields['order']}") if fields.get("order") else None
    earlier = [entry for entry in ledger if entry["supplier"] == message["supplier"]] + [
        other["fields"] for other in earlier_than(message)
        if other["kind"] == "invoice" and other["supplier"] == message["supplier"]
    ]
    credits = [
        other["fields"] for other in messages.values()
        if other.get("kind") == "credit_note" and other["supplier"] == message["supplier"]
        and other["fields"].get("credits") == fields["number"]
    ]
    message["decision"] = matching.decide(fields, supplier, order, earlier, credits, message["from"], message["text"])


def decide_credit(message):
    supplier = ask_purchasing(f"/suppliers/{message['supplier']}") if message["supplier"] else None
    target = next(
        (other for other in messages.values()
         if other.get("kind") == "invoice" and other["supplier"] == message["supplier"]
         and other["fields"]["number"] == message["fields"].get("credits")),
        None,
    )
    message["decision"] = matching.decide_credit(message["fields"], supplier, target and target["fields"])
    if target:
        decide_invoice(target)  # the credit changes what we owe on that invoice


def process(message):
    try:
        message["kind"], message["fields"] = read(message)
        found = ask_purchasing(
            "/suppliers/find",
            email=message["fields"].get("supplier_email") or message["from"],
            name=message["fields"].get("supplier_name") or "",
        )
        message["supplier"] = found and found["id"]
        if message["kind"] == "invoice":
            decide_invoice(message)
        elif message["kind"] == "credit_note":
            decide_credit(message)
        elif message["kind"] == "bank_details_change":
            supplier = message["supplier"] and ask_purchasing(f"/suppliers/{message['supplier']}")
            message["decision"] = matching.decide_bank_change(supplier, message["from"])
        elif message["kind"] == "question":
            message["decision"] = {"action": "reply", "reasons": [message["fields"]["summary"]]}
        else:
            message["decision"] = {"action": "query", "reasons": ["Not an invoice: a person needs to read it."]}
        message["status"] = "done"
        message.pop("error", None)
    except Exception as error:
        message["status"], message["error"] = "failed", f"{type(error).__name__}: {error}"


def read_new():
    with working:
        for message in sorted(messages.values(), key=lambda m: m["id"]):
            if message["status"] in ("new", "failed"):
                message["status"] = "reading"
                process(message)
                save()


@app.post("/inbox/check", status_code=202)
def check_inbox(background: BackgroundTasks):
    """Pick up new messages, and retry any that failed. They're read in the background."""
    new = [path for path in sorted(INBOX.iterdir()) if path.stem not in messages]
    for path in new:
        messages[path.stem] = {"id": path.stem, "file": path.name, "status": "new", **envelope(path)}
    save()
    background.add_task(read_new)
    return {"new": len(new)}


@app.get("/messages")
def list_messages():
    return [{k: v for k, v in m.items() if k != "text"} for m in sorted(messages.values(), key=lambda m: m["id"])]


@app.get("/messages/{message_id}")
def get_message(message_id: str):
    if message_id not in messages:
        raise HTTPException(404, "No such message")
    return messages[message_id]


@app.post("/messages/{message_id}/approve")
def approve(message_id: str, x_user: str | None = Header(None), x_approval_limit: float | None = Header(None)):
    """Approve an invoice for payment. Who is approving comes from the BFF, which signed them in."""
    if x_user is None or x_approval_limit is None:
        raise HTTPException(401, "Who is approving?")
    message = get_message(message_id)
    decision = message.get("decision") or {}
    if decision.get("action") != "pay":
        raise HTTPException(409, "Only an invoice marked pay can be approved.")
    if message.get("approval"):
        return message  # approving twice doesn't pay twice
    if decision["amount"] > x_approval_limit:
        raise HTTPException(
            403, f"£{decision['amount']:,.2f} is over your £{x_approval_limit:,.0f} limit: a finance manager must approve it."
        )
    message["approval"] = {"by": x_user, "at": datetime.now().isoformat(timespec="minutes")}
    save()
    return message


@app.delete("/messages")
def start_over():
    """Forget every message, to read the inbox again from the start."""
    messages.clear()
    save()
    return {"messages": 0}


# The agent's view: one read-only tool. It can see what we decided, but it can't approve anything.
@tools.tool(name="find_invoices")
def find_invoices_tool(supplier_id: str) -> str:
    """Every invoice and credit note from a supplier: earlier ones with their payments, and those in the inbox now
    with what we decided about them."""
    found = [entry for entry in ledger if entry["supplier"] == supplier_id]
    for message in messages.values():
        if message.get("kind") in ("invoice", "credit_note") and message.get("supplier") == supplier_id:
            found.append({
                "kind": message["kind"], "received": message["received"], **message["fields"],
                "decision": message.get("decision"), "approval": message.get("approval"),
            })
    return json.dumps(found) if found else f"No invoices from {supplier_id}."


app.mount("/mcp", tools.streamable_http_app(streamable_http_path="/"))

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=PORT, access_log=False)
