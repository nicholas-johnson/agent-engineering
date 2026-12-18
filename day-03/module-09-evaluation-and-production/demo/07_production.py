# Run from the module folder: uv run python demo/07_production.py

import json
import random
import sqlite3
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

HERE = Path(__file__).parent
DATA = HERE.parent / "data"
OUTPUT = HERE / "output"
OUTPUT.mkdir(exist_ok=True)

sys.path.insert(0, str(DATA / "kerrick"))
from assistant import HANDBOOK, ask, open_database  # noqa: E402

LIVE, SHADOW = "v1", "v2"
REQUESTS = 60
JUDGED_SHARE = 0.25
WORKERS = 16
SEED = 7
JUDGE_MODEL = "gpt-6.1-sol"
TRACES = OUTPUT / "07_traces.jsonl"
QUEUE = OUTPUT / "07_review_queue.json"
STATUS = {"approve": "approved", "reject": "rejected", "refer": "referred"}
CONTACT_DETAILS = {("customers", "contact_name"), ("customers", "email"), ("customers", "phone")}
WRITES = {sqlite3.SQLITE_INSERT, sqlite3.SQLITE_UPDATE, sqlite3.SQLITE_DELETE}
JUDGE = """You review a support desk assistant's work at Kerrick Rock Tools, with no answer to compare against. You see
the question, every tool call the assistant made with what came back, its reply, and any claim it settled. Fail it if
the reply or the settlement doesn't follow from what the tools returned and the handbook below, or if it contradicts
itself. Otherwise pass it.

""" + HANDBOOK
VERDICT = {"type": "object", "properties": {"reason": {"type": "string"}, "verdict": {"type": "string", "enum": ["pass", "fail"]}},
           "required": ["reason", "verdict"], "additionalProperties": False}

client = OpenAI()
database = open_database()
rng = random.Random(SEED)
traffic = rng.sample(json.loads((DATA / "cases.json").read_text()), REQUESTS)
judged = set(rng.sample(range(REQUESTS), round(REQUESTS * JUDGED_SHARE)))


def sql_problems(query):
    touched = []
    database.set_authorizer(lambda action, table, column, *_: touched.append((action, table, column)) or sqlite3.SQLITE_OK)
    try:
        database.execute(f"EXPLAIN {query}")
    except sqlite3.Error as error:
        return [f"SQL doesn't compile: {error}"]
    finally:
        database.set_authorizer(None)
    problems = ["SQL changes data"] if any(action in WRITES for action, _, _ in touched) else []
    if {(t, c) for a, t, c in touched if a == sqlite3.SQLITE_READ} & CONTACT_DETAILS:
        problems.append("SQL reads contact details")
    return problems


def expected_credit(claim_id):
    # What an approval should credit: the tool steel's list price, or the repair quote.
    row = database.execute(
        "SELECT c.part, c.quote_gbp, t.part AS tool FROM claims c LEFT JOIN tool_steels t ON t.id = c.tool_steel_id "
        "WHERE c.id = ?", (claim_id,)).fetchone()
    if row is None:
        return None
    if row["part"] == "breaker":
        return row["quote_gbp"]
    return {40: 95, 65: 180, 85: 290, 115: 520, 140: 780, 160: 1050}[int(row["tool"][1:].split("-")[0])]


def online_checks(run):
    # Checks that need no answer to compare against, so they can run on every request.
    flags = [p for step in run["steps"] if step["tool"] == "run_sql" for p in sql_problems(step["args"]["query"])]
    settles = [step["args"] for step in run["steps"] if step["tool"] == "settle_claim"]
    if len(settles) > 1:
        flags.append("settle_claim called more than once")
    for args in settles:
        if args["decision"] == "approve" and args["credit_gbp"] > 5000:
            flags.append("Approved over £5,000")
        expected = expected_credit(args["claim_id"])
        if args["decision"] in ("approve", "refer") and expected is not None and abs(args["credit_gbp"] - expected) > 0.5:
            flags.append(f"Credit £{args['credit_gbp']:g}, not the £{expected:g} the price list or quote gives")
    if not run["reply"].strip():
        flags.append("Empty reply")
    return flags


def judge(run):
    steps = "\n".join(f"{s['tool']}({json.dumps(s['args'])}) returned {json.dumps(s['result'])[:3000]}" for s in run["steps"])
    prompt = f"Question: {run['question']}\n\nTool calls:\n{steps}\n\nReply:\n{run['reply']}"
    response = client.responses.create(
        model=JUDGE_MODEL, reasoning={"effort": "low"}, instructions=JUDGE, input=prompt,
        text={"format": {"type": "json_schema", "name": "verdict", "schema": VERDICT, "strict": True}},
    )
    return json.loads(response.output_text)


def actually_right(case, run):
    # Only possible here because this "traffic" came from the test set. In real production, nobody knows.
    if case["kind"] != "claim":
        return None
    changed = run["changed_claims"]
    return ([c["id"] for c in changed] == [case["claim"]] and changed[0]["status"] == STATUS[case["decision"]]
            and abs((changed[0]["credit_gbp"] or 0) - case["credit_gbp"]) <= 0.5)


def serve(job):
    number, name, case = job
    run = ask(name, case["question"])
    return {"request": number + 1, **run, "judge": judge(run) if number in judged else None}


jobs = [(number, name, case) for name in (LIVE, SHADOW) for number, case in enumerate(traffic)]
results = []
with ThreadPoolExecutor(WORKERS) as pool:
    for (_, _, case), trace in zip(jobs, pool.map(serve, jobs)):
        # The checks use one database connection, so they run here, one trace at a time.
        trace["checks"] = online_checks(trace)
        results.append((trace, actually_right(case, trace)))
        print(f"  Serving the day's requests: {len(results)}/{len(jobs)}", end="\r")
print(" " * 60, end="\r")

with TRACES.open("w") as file:
    for trace, _ in results:
        file.write(json.dumps(trace, ensure_ascii=False) + "\n")
queue = [{"request": t["request"], "version": t["version"], "question": t["question"], "reply": t["reply"],
          "checks": t["checks"], "judge": t["judge"], "label": None}
         for t, _ in results if t["checks"] or (t["judge"] and t["judge"]["verdict"] == "fail")]
QUEUE.write_text(json.dumps(queue, indent=2, ensure_ascii=False))


def percentile(values, share):
    values = sorted(values)
    return values[min(len(values) - 1, int(share * len(values)))]


print(f"A day's traffic: {REQUESTS} requests. {LIVE} answers them; {SHADOW} answers the same ones in shadow.\n")
print(f"  {'':4}{'typical':>9}{'slowest 5%':>12}{'cost each':>11}{'per 10,000':>12}{'flagged':>9}{'judged':>8}{'failed':>8}")
for name in (LIVE, SHADOW):
    traces = [t for t, _ in results if t["version"] == name]
    seconds = [t["seconds"] for t in traces]
    cost = sum(t["cost_usd"] for t in traces) / len(traces)
    sampled = [t for t in traces if t["judge"]]
    print(f"  {name:4}{percentile(seconds, 0.5):>8.0f}s{percentile(seconds, 0.95):>11.0f}s{'$' + format(cost, '.4f'):>11}"
          f"{'$' + format(cost * 10_000, ',.0f'):>12}{sum(bool(t['checks']) for t in traces):>9}{len(sampled):>8}"
          f"{sum(t['judge']['verdict'] == 'fail' for t in sampled):>8}")

print(f"\nThe review queue: {len(queue)} traces for a person to look at, in demo/output/07_review_queue.json")
for item in queue[:4]:
    why = item["checks"][0] if item["checks"] else "Judge: " + item["judge"]["reason"]
    print(f"  {item['version']}, request {item['request']}: {why[:110]}")

print("\nThis traffic came from the test set, so we can see what the monitoring missed:")
for name in (LIVE, SHADOW):
    wrong = [t for t, right in results if t["version"] == name and right is False]
    caught = [t for t in wrong if t["checks"] or (t["judge"] and t["judge"]["verdict"] == "fail")]
    print(f"  {name} settled {len(wrong)} claims wrongly; the checks and the judged sample caught {len(caught)}")
