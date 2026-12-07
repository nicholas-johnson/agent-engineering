"""Module 10's invoice inbox: start the services from a copy, read the inbox, and check the decisions."""

from __future__ import annotations

import importlib.util
import json
import shutil
import socket
import subprocess
import sys
import time
from pathlib import Path

import httpx
import pytest

from tests.conftest import REPO_ROOT, check_requirements, find_module

ARCHITECTURE = REPO_ROOT / find_module("architecture")
PLAIN_CODE = {"purchasing": 8001, "invoices": 8002}
WITH_EXTRACTION = {**PLAIN_CODE, "extraction": 8003}
EXPECTED = json.loads((ARCHITECTURE / "data" / "expected.json").read_text())


def _port_in_use(port: int) -> bool:
    with socket.socket() as sock:
        return sock.connect_ex(("127.0.0.1", port)) == 0


def _wait_for(port: int) -> None:
    for _ in range(300):
        if _port_in_use(port):
            return
        time.sleep(0.1)
    raise AssertionError(f"Nothing started on port {port}")


def _start(services: dict[str, int], tmp_path: Path) -> list[subprocess.Popen]:
    busy = [port for port in services.values() if _port_in_use(port)]
    if busy:
        pytest.skip(f"Ports {busy} are in use: stop the Module 10 services first")
    # A copy, so the test never touches the state in app/output.
    for folder in ("app", "data"):
        shutil.copytree(ARCHITECTURE / folder, tmp_path / folder, ignore=shutil.ignore_patterns("output", "__pycache__"))
    processes = [
        subprocess.Popen(
            [sys.executable, str(tmp_path / "app" / name / "main.py")],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        for name in services
    ]
    for port in services.values():
        _wait_for(port)
    return processes


def _stop(processes: list[subprocess.Popen]) -> None:
    for process in processes:
        process.terminate()
    for process in processes:
        process.wait(timeout=10)


def _read_inbox(timeout: float) -> dict[str, dict]:
    assert httpx.post("http://127.0.0.1:8002/inbox/check").json() == {"new": len(EXPECTED)}
    deadline = time.time() + timeout
    while time.time() < deadline:
        messages = httpx.get("http://127.0.0.1:8002/messages").json()
        if all(m["status"] in ("done", "failed") for m in messages):
            return {m["id"]: m for m in messages}
        time.sleep(0.5)
    raise AssertionError("The inbox took too long to read")


@pytest.mark.offline
def test_expected_answers_cover_the_inbox() -> None:
    inbox = sorted(path.stem for path in (ARCHITECTURE / "data" / "inbox").iterdir())
    assert inbox == sorted(EXPECTED)


@pytest.mark.offline
def test_plain_code_decides_every_e_invoice(tmp_path: Path) -> None:
    """No model needed: the structured invoices get the expected answer from the rules alone."""
    processes = _start(PLAIN_CODE, tmp_path)
    try:
        messages = _read_inbox(timeout=30)
    finally:
        _stop(processes)

    for message_id, message in messages.items():
        if not message["file"].endswith(".json"):
            continue
        decision = message["decision"]
        expected = EXPECTED[message_id]
        if message_id == "16-millbrook-mfm-4484":
            # A query until the credit note, which is an email, has been read.
            assert decision["action"] == "query", decision
            continue
        assert decision["action"] == expected["action"], (message_id, decision)
        if "amount" in expected:
            assert decision["amount"] == pytest.approx(expected["amount"]), (message_id, decision)


@pytest.mark.api
def test_every_message_gets_the_expected_answer(tmp_path: Path, pytestconfig: pytest.Config) -> None:
    """With the model reading the emails, the rules give the expected answer for all 23 messages."""
    check_requirements(pytestconfig, keys=("OPENAI_API_KEY",))
    processes = _start(WITH_EXTRACTION, tmp_path)
    try:
        messages = _read_inbox(timeout=180)
    finally:
        _stop(processes)

    wrong = []
    for message_id, expected in EXPECTED.items():
        decision = messages[message_id].get("decision") or {}
        if decision.get("action") != expected["action"]:
            wrong.append((message_id, decision))
        elif "amount" in expected and decision.get("amount") != pytest.approx(expected["amount"]):
            wrong.append((message_id, decision))
    assert not wrong, wrong


@pytest.mark.offline
def test_new_bank_details_are_queried_even_if_the_model_misses_them() -> None:
    """The rules look for sort codes in the email itself, so a misread can't lead to a payment."""
    spec = importlib.util.spec_from_file_location("matching", ARCHITECTURE / "app" / "invoices" / "matching.py")
    matching = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(matching)
    data = ARCHITECTURE / "data"
    kestrel = next(s for s in json.loads((data / "suppliers.json").read_text()) if s["id"] == "kestrel")
    order = next(o for o in json.loads((data / "purchase_orders.json").read_text()) if o["number"] == "PO-2704")
    order["deliveries"] = [d for d in json.loads((data / "deliveries.json").read_text()) if d["order"] == "PO-2704"]
    text = (data / "inbox" / "17-kestrel-kp-21095-new-bank.txt").read_text()
    # What the model returned when it missed the new bank details.
    misread = {
        "number": "KP-21095", "date": "2026-12-02", "order": "PO-2704", "total": 213.6, "bank": None,
        "lines": [{"item": "PK-BAG2", "description": "Paper bread bag", "quantity": 4, "price": 44.5, "vat_rate": 20}],
    }
    decision = matching.decide(misread, kestrel, order, [], [], "ar@kestrelpack.example", text)
    assert decision["action"] == "query"
    assert "bank details" in decision["reasons"][0]


@pytest.mark.offline
def test_the_invoices_service_enforces_approval_limits(tmp_path: Path) -> None:
    """Through the BFF: a clerk can't approve over £5,000, and approving twice doesn't pay twice."""
    processes = _start({**PLAIN_CODE, "bff": 8000}, tmp_path)
    try:
        _read_inbox(timeout=30)
        alex, jo = httpx.Client(base_url="http://127.0.0.1:8000"), httpx.Client(base_url="http://127.0.0.1:8000")
        assert alex.post("/api/sign-in", json={"user": "alex"}).is_success
        assert jo.post("/api/sign-in", json={"user": "jo"}).is_success

        assert alex.post("/api/messages/01-millbrook-mfm-4471/approve").json()["by"] == "Alex Moran"
        over = alex.post("/api/messages/20-kestrel-kp-21110/approve")
        assert over.status_code == 403
        assert "over your £5,000 limit" in over.json()["detail"]
        assert jo.post("/api/messages/20-kestrel-kp-21110/approve").json()["by"] == "Jo Lindqvist"
        assert jo.post("/api/messages/01-millbrook-mfm-4471/approve").json()["by"] == "Alex Moran"
        assert alex.post("/api/messages/14-ashdown-ae-0962/approve").status_code == 409  # a query, not a pay
        assert httpx.get("http://127.0.0.1:8000/api/inbox").status_code == 401
    finally:
        _stop(processes)


@pytest.mark.offline
def test_the_services_offer_read_only_tools_over_mcp(tmp_path: Path) -> None:
    """The agent's tools: no bank details, and nothing that can change a record."""
    import asyncio

    from mcp import Client

    async def check() -> None:
        async with Client("http://127.0.0.1:8001/mcp/") as purchasing, Client("http://127.0.0.1:8002/mcp/") as invoices:
            assert {t.name for t in (await purchasing.list_tools()).tools} == {"find_supplier", "get_contract", "get_order"}
            assert {t.name for t in (await invoices.list_tools()).tools} == {"find_invoices"}
            supplier = json.loads((await purchasing.call_tool("find_supplier", {"name": "Millbrook"})).content[0].text)
            assert supplier["id"] == "millbrook" and "bank" not in supplier
            ledger = json.loads((await invoices.call_tool("find_invoices", {"supplier_id": "millbrook"})).content[0].text)
            assert any(entry["number"] == "MFM-4398" and entry["payment"]["amount"] == 511.20 for entry in ledger)

    processes = _start(PLAIN_CODE, tmp_path)
    try:
        asyncio.run(check())
    finally:
        _stop(processes)


@pytest.mark.api
def test_the_agent_drafts_a_reply_from_the_records(tmp_path: Path, pytestconfig: pytest.Config) -> None:
    """Millbrook's short-payment question: the draft should rest on the ledger and the delivery note."""
    check_requirements(pytestconfig, keys=("OPENAI_API_KEY",))
    processes = _start({**WITH_EXTRACTION, "disputes": 8004, "bff": 8000}, tmp_path)
    try:
        _read_inbox(timeout=180)
        bff = httpx.Client(base_url="http://127.0.0.1:8000", timeout=httpx.Timeout(5, read=120))
        bff.post("/api/sign-in", json={"user": "alex"})
        events = [
            json.loads(line.removeprefix("data: "))
            for line in bff.post("/api/messages/07-millbrook-short-payment/draft").text.split("\n\n")
            if line
        ]
    finally:
        _stop(processes)

    tools = {event["name"] for event in events if event["type"] == "tool"}
    reply = "".join(event["text"] for event in events if event["type"] == "text")
    assert {"find_invoices", "get_order"} <= tools, tools
    assert "511.20" in reply and "36" in reply, reply
    assert events[-1]["type"] == "done"
