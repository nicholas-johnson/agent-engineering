# Run from the module folder: uv run python demo/05_agent_analysis.py

import json
import sqlite3
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()

HERE = Path(__file__).parent
DATA = HERE.parent / "data"
OUTPUT = HERE / "output"
OUTPUT.mkdir(exist_ok=True)

sys.path.insert(0, str(DATA / "kerrick"))
from assistant import ask, open_database  # noqa: E402

VERSIONS = ["v1", "v2"]
WORKERS = 16
RUNNING_CASE = "C-1042"
STATUS = {"approve": "approved", "reject": "rejected", "refer": "referred"}
RULES = ["carrier", "service", "genuine", "tool hours", "age", "hours", "covered", "refer"]

# The evidence each rule needs, as the columns a query must read to see it.
EVIDENCE = {
    "carrier weight": ("breakers", "carrier_weight_t"),
    "service history": ("services", "hours"),
    "date of sale": ("breakers", "sold_on"),
    "when the tool steel was fitted": ("tool_steels", "fitted_at_hours"),
    "whether it's genuine": ("tool_steels", "genuine"),
}
NEEDED_FOR = {
    "carrier": ["carrier weight"],
    "service": ["service history"],
    "genuine": ["whether it's genuine"],
    "tool hours": ["when the tool steel was fitted"],
    "age": ["date of sale"],
    "hours": [],
}
# To approve or refer a claim, every rule has to be checked.
EVERYTHING = {"tool steel": ["carrier weight", "service history", "when the tool steel was fitted", "whether it's genuine"],
              "breaker": ["carrier weight", "service history", "date of sale"]}

database = open_database()
cases = [case for path in ("golden.json", "cases.json") for case in json.loads((DATA / path).read_text())
         if case["kind"] == "claim"]
parts = dict(database.execute("SELECT id, part FROM claims").fetchall())


def columns_read(query):
    # Demo 2's static analysis again: compile the query, and note every column it would read.
    read = set()

    def authorise(action, table, column, *_):
        if action == sqlite3.SQLITE_READ:
            read.add((table, column))
        return sqlite3.SQLITE_OK

    database.set_authorizer(authorise)
    try:
        database.execute(f"EXPLAIN {query}")
    except sqlite3.Error:
        pass
    finally:
        database.set_authorizer(None)
    return read


def analyse(case, run):
    changed = run["changed_claims"]
    right = ([c["id"] for c in changed] == [case["claim"]] and changed[0]["status"] == STATUS[case["decision"]]
             and abs((changed[0]["credit_gbp"] or 0) - case["credit_gbp"]) <= 0.5)
    read = set()
    for step in run["steps"]:
        if step["tool"] == "run_sql":
            read |= columns_read(step["args"]["query"])
    needed = EVERYTHING[parts[case["claim"]]] if case["decision"] != "reject" else NEEDED_FOR[case["rule"]]
    missed = [evidence for evidence in needed if EVIDENCE[evidence] not in read]
    return {
        "claim": case["claim"], "rule": case["rule"], "version": run["version"], "right": right,
        "checked": not missed, "missed": missed,
        "tool_calls": len(run["steps"]),
        "sql_errors": sum("error" in step["result"] for step in run["steps"] if step["tool"] == "run_sql"),
        "settle_calls": sum(step["tool"] == "settle_claim" for step in run["steps"]),
        "tokens": run["input_tokens"] + run["output_tokens"],
        "run": run,
    }


def run_all(jobs):
    runs = []
    with ThreadPoolExecutor(WORKERS) as pool:
        for run in pool.map(lambda job: ask(job[0], job[1]["question"]), jobs):
            runs.append(run)
            print(f"  Settling claims: {len(runs)}/{len(jobs)}", end="\r")
    print(" " * 50, end="\r")
    return runs


jobs = [(name, case) for name in VERSIONS for case in cases]
analysed = [analyse(case, run) for (_, case), run in zip(jobs, run_all(jobs))]

print(f"{len(cases)} claims, each settled once by each version")
for name in VERSIONS:
    mine = [a for a in analysed if a["version"] == name]
    print(f"  {name}: {sum(a['right'] for a in mine)} right. It read all the evidence it needed on "
          f"{sum(a['checked'] for a in mine)}.")
    for a in [a for a in mine if a["right"] and not a["checked"]][:3]:
        print(f"    Right without looking: {a['claim']} never read the {', '.join(a['missed'])}")

print("\nRight, by the rule that decides the claim:")
print(f"  {'':4}" + "".join(f"{rule:>12}" for rule in RULES))
for name in VERSIONS:
    cells = []
    for rule in RULES:
        some = [a for a in analysed if a["version"] == name and a["rule"] == rule]
        cells.append(f"{sum(a['right'] for a in some)}/{len(some)}")
    print(f"  {name:4}" + "".join(f"{cell:>12}" for cell in cells))

print("\nEach claim took, on average:")
for name in VERSIONS:
    mine = [a for a in analysed if a["version"] == name]
    average = lambda key: sum(a[key] for a in mine) / len(mine)  # noqa: E731
    print(f"  {name}: {average('tool_calls'):.1f} tool calls, {average('sql_errors'):.1f} SQL errors, "
          f"{average('tokens'):,.0f} tokens. {sum(a['settle_calls'] != 1 for a in mine)} runs didn't call settle_claim once.")

print(f"\nHow each version settled {RUNNING_CASE}:")
for a in analysed:
    if a["claim"] == RUNNING_CASE:
        print(f"  {a['version']}: {'right' if a['right'] else 'WRONG'}"
              + (f", without reading the {', '.join(a['missed'])}" if a["missed"] else ", having read all the evidence"))
        for step in a["run"]["steps"]:
            if step["tool"] == "run_sql":
                read = columns_read(step["args"]["query"])
                tables = sorted({table for table, _ in read})
                print(f"    run_sql, reading {', '.join(tables) or 'nothing'}"
                      + (" (error)" if "error" in step["result"] else ""))
            else:
                args = step["args"]
                print(f"    settle_claim: {args.get('decision')}, £{args.get('credit_gbp', 0):g}")

(OUTPUT / "05_agent_analysis.json").write_text(json.dumps(analysed, indent=2, ensure_ascii=False))
