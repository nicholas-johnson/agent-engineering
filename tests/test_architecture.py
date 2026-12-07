"""Module 10's invoice inbox: start the services from a copy, read the inbox, and check the decisions."""

from __future__ import annotations

import json
import shutil
import socket
import subprocess
import sys
import time
from pathlib import Path

import httpx
import pytest

from tests.conftest import REPO_ROOT, find_module

ARCHITECTURE = REPO_ROOT / find_module("architecture")
PLAIN_CODE = {"purchasing": 8001, "invoices": 8002}
EXPECTED = json.loads((ARCHITECTURE / "data" / "expected.json").read_text())


def _port_in_use(port: int) -> bool:
    with socket.socket() as sock:
        return sock.connect_ex(("127.0.0.1", port)) == 0


def _wait_for(port: int) -> None:
    for _ in range(100):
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
        for process in processes:
            process.terminate()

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
