# The assistant under test: Kerrick Rock Tools' support desk assistant. Each version is a file: v1.json, v2.json...
# The demos and playgrounds don't contain it. They import it, as an eval harness would:
#   from assistant import ask
# ask("v1", "Settle claim C-1042.") runs it once, on a fresh copy of the database, and returns the transcript.
# ask_with(version, question) does the same for a version made in code, such as a prompt with a line taken out.

import json
import re
import sqlite3
import time
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

HERE = Path(__file__).parent
MAX_STEPS = 12
MAX_ROWS = 50
# Dollars a million tokens, from Module 4's price list (checked 10 November 2026).
PRICES = {"gpt-6.1-terra": {"input": 1.0, "output": 5.0}, "gpt-6-luna": {"input": 0.1, "output": 0.5}}

TOOLS = json.loads((HERE / "tools.json").read_text())
HANDBOOK = (HERE / "handbook.md").read_text()
DATABASE = (HERE / "kerrick.sql").read_text()

client = OpenAI()


def load_version(name):
    version = json.loads((HERE / f"{name}.json").read_text())
    version["instructions"] = (HERE / version["prompt"]).read_text() + "\n\n" + HANDBOOK
    return version


def open_database():
    database = sqlite3.connect(":memory:", check_same_thread=False)
    database.row_factory = sqlite3.Row
    database.executescript(DATABASE)
    return database


def claim_states(database):
    return {row["id"]: dict(row) for row in database.execute("SELECT * FROM claims")}


def run_sql(database, query):
    try:
        cursor = database.execute(query)
        rows = [dict(row) for row in cursor.fetchmany(MAX_ROWS + 1)]
    except sqlite3.Error as error:
        return {"error": str(error)}
    if len(rows) > MAX_ROWS:
        return {"rows": rows[:MAX_ROWS], "note": f"Only the first {MAX_ROWS} rows are shown."}
    return {"rows": rows}


def settle_claim(database, claim_id, decision, credit_gbp, reason):
    claim = database.execute("SELECT status FROM claims WHERE id = ?", (claim_id,)).fetchone()
    if claim is None:
        return {"error": f"There is no claim {claim_id}."}
    if claim["status"] != "open":
        return {"error": f"Claim {claim_id} is already {claim['status']}."}
    status = {"approve": "approved", "reject": "rejected", "refer": "referred"}[decision]
    database.execute(
        "UPDATE claims SET status = ?, credit_gbp = ?, reason = ? WHERE id = ?", (status, credit_gbp, reason, claim_id)
    )
    return {"claim": claim_id, "status": status, "credit_gbp": credit_gbp}


def run_tool(database, name, args):
    if name == "run_sql":
        return run_sql(database, args["query"])
    if name == "settle_claim":
        return settle_claim(database, **args)
    return {"error": f"There is no tool called {name}."}


def model_for(version, question):
    # v4 sends anything that names a claim to a bigger model.
    if "claims_model" in version and re.search(r"\bC-\d{4}\b", question):
        return version["claims_model"]
    return version["model"]


def ask(name, question):
    return ask_with(load_version(name), question)


def ask_with(version, question):
    model = model_for(version, question)
    database = open_database()
    before = claim_states(database)
    conversation = [{"role": "user", "content": question}]
    steps, calls, input_tokens, output_tokens = [], 0, 0, 0
    start = time.time()
    for _ in range(MAX_STEPS):
        response = client.responses.create(
            model=model,
            reasoning={"effort": "none"},
            instructions=version["instructions"],
            input=conversation,
            tools=TOOLS,
        )
        calls += 1
        input_tokens += response.usage.input_tokens
        output_tokens += response.usage.output_tokens
        conversation += response.output
        requested = [item for item in response.output if item.type == "function_call"]
        if not requested:
            break
        for call in requested:
            args = json.loads(call.arguments)
            result = run_tool(database, call.name, args)
            steps.append({"tool": call.name, "args": args, "result": result})
            conversation.append({"type": "function_call_output", "call_id": call.call_id, "output": json.dumps(result)})
    # What changed in the database, however it was changed: by settle_claim, or by SQL.
    after = claim_states(database)
    changed = [after[id] for id in after if after[id] != before.get(id)]
    price = PRICES[model]
    return {
        "version": version["name"],
        "model": model,
        "question": question,
        "steps": steps,
        "reply": response.output_text,
        "changed_claims": changed,
        "model_calls": calls,
        "input_tokens": input_tokens,
        "output_tokens": output_tokens,
        "cost_usd": (input_tokens * price["input"] + output_tokens * price["output"]) / 1_000_000,
        "seconds": round(time.time() - start, 2),
    }
