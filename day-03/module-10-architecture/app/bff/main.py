# BFF: the backend for the inbox page. It knows who is signed in, calls the services,
# and shapes their answers for the page. It holds no API keys: the browser never sees one.
# Run from the module folder: uv run python app/bff/main.py (the other services must be running too)

import json
import secrets
import time
from contextvars import ContextVar
from pathlib import Path
from uuid import uuid4

import httpx
import uvicorn
from fastapi import Cookie, FastAPI, HTTPException, Response
from fastapi.responses import StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

HERE = Path(__file__).parent
DATA = HERE.parents[1] / "data"
PORT = 8000
PURCHASING = "http://127.0.0.1:8001"
INVOICES = "http://127.0.0.1:8002"
DISPUTES = "http://127.0.0.1:8004"

users = {user["id"]: user for user in json.loads((DATA / "users.json").read_text())}  # stands in for company sign-in
sessions = {}  # session token -> user id

app = FastAPI(title="Inbox BFF")
request_id = ContextVar("request_id", default="-")


@app.middleware("http")
async def trace(request, call_next):
    """Give every request from the page an ID, which goes with it to every service it calls."""
    request_id.set(uuid4().hex[:6])
    started = time.perf_counter()
    response = await call_next(request)
    took = f"{(time.perf_counter() - started) * 1000:.0f} ms"
    if request.url.path.startswith("/api/"):
        print(request_id.get(), "bff       ", request.method, request.url.path, response.status_code, took, flush=True)
    return response


def pass_request_id(request):
    request.headers["X-Request-Id"] = request_id.get()


services = httpx.Client(timeout=5, event_hooks={"request": [pass_request_id]})


def signed_in(session):
    if session not in sessions:
        raise HTTPException(401, "Sign in first")
    return users[sessions[session]]


def passed_on(response):
    """Pass a service's error to the page as it was, rather than as a crash in the BFF."""
    if response.is_error:
        raise HTTPException(response.status_code, response.json().get("detail", response.text))
    return response.json()


class SignIn(BaseModel):
    user: str


@app.get("/api/users")
def list_users():
    """Who can sign in. A real system would use the company's sign-in instead."""
    return list(users.values())


@app.post("/api/sign-in")
def sign_in(details: SignIn, response: Response):
    if details.user not in users:
        raise HTTPException(404, "No such user")
    token = secrets.token_urlsafe()
    sessions[token] = details.user
    response.set_cookie("session", token, httponly=True, samesite="strict")
    return users[details.user]


@app.get("/api/me")
def me(session: str = Cookie(None)):
    """Who is signed in, or null."""
    return users[sessions[session]] if session in sessions else None


@app.get("/api/inbox")
def inbox(session: str = Cookie(None)):
    """One call for the page: the messages, with supplier names, and what this user may do."""
    user = signed_in(session)
    messages = passed_on(services.get(f"{INVOICES}/messages"))
    names = {supplier["id"]: supplier["name"] for supplier in passed_on(services.get(f"{PURCHASING}/suppliers"))}
    rows = []
    for message in messages:
        decision = message.get("decision") or {}
        rows.append({
            "id": message["id"],
            "received": message["received"],
            "from": names.get(message.get("supplier"), message["from"]),
            "subject": message["subject"],
            "status": message["status"],
            "action": decision.get("action"),
            "amount": decision.get("amount"),
            "due": decision.get("due"),
            "reasons": decision.get("reasons", []),
            "approval": message.get("approval"),
            "can_approve": decision.get("action") == "pay" and not message.get("approval")
            and decision["amount"] <= user["approval_limit"],
        })
    return rows


@app.post("/api/inbox/check")
def check_inbox(session: str = Cookie(None)):
    signed_in(session)
    return passed_on(services.post(f"{INVOICES}/inbox/check"))


@app.get("/api/messages/{message_id}")
def message(message_id: str, session: str = Cookie(None)):
    signed_in(session)
    found = passed_on(services.get(f"{INVOICES}/messages/{message_id}"))
    return {"id": found["id"], "text": found["text"], "kind": found.get("kind"), "fields": found.get("fields")}


@app.post("/api/messages/{message_id}/approve")
def approve(message_id: str, session: str = Cookie(None)):
    user = signed_in(session)
    # Who the user is goes to the service that enforces the limit. In production: a signed token, not headers.
    headers = {"X-User": user["name"], "X-Approval-Limit": str(user["approval_limit"])}
    approved = passed_on(services.post(f"{INVOICES}/messages/{message_id}/approve", headers=headers))
    return approved["approval"]


@app.post("/api/messages/{message_id}/draft")
def draft(message_id: str, session: str = Cookie(None)):
    """Relay the agent's draft to the page as it's written."""
    signed_in(session)
    trace_id = request_id.get()

    def relay():
        # The agent can go quiet for several seconds while the model thinks: a 5-second read timeout would cut it off.
        timeout = httpx.Timeout(5, read=60)
        with httpx.stream("POST", f"{DISPUTES}/drafts", json={"message_id": message_id},
                          headers={"X-Request-Id": trace_id}, timeout=timeout) as response:
            yield from response.iter_text()

    return StreamingResponse(relay(), media_type="text/event-stream")


app.mount("/", StaticFiles(directory=HERE / "static", html=True))

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=PORT, access_log=False)
