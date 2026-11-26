# Prompt surgery — take v1's prompt apart one rule at a time, and see which rules the assistant really needs.
# Run from the module folder: uv run python playground/prompt-surgery/play.py
#                         or: source ../../.venv/bin/activate && python playground/prompt-surgery/play.py
#
# To play: change the model, or edit the rules, and see which claims start going wrong.
# Each version of the prompt settles the golden set's ten claims, twice each.

import json
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()

HERE = Path(__file__).parent
DATA = HERE.parent.parent / "data"
OUTPUT = HERE / "output"
OUTPUT.mkdir(exist_ok=True)

sys.path.insert(0, str(DATA / "kerrick"))
from assistant import HANDBOOK, ask_with  # noqa: E402

MODEL = "gpt-6-luna"  # v2's model. Try v1's, "gpt-6.1-terra".
RUNS = 2
WORKERS = 16
STATUS = {"approve": "approved", "reject": "rejected", "refer": "referred"}

prompt = (DATA / "kerrick" / "prompt_v1.md").read_text()
# The rules are the bullet points under "How to work:", before the database is described.
how_to_work = prompt.split("How to work:")[1].split("The database (SQLite):")[0]
rules = [line for line in how_to_work.splitlines() if line.startswith("- ")]
claims = [case for case in json.loads((DATA / "golden.json").read_text()) if case["kind"] == "claim"]

# The full prompt, the prompt with each rule taken out in turn, and the prompt with no rules at all.
variants = {"Full prompt": prompt}
for rule in rules:
    variants[f"Without: {rule[2:48]}..."] = prompt.replace(rule + "\n", "")
variants["No rules at all"] = "\n".join(line for line in prompt.splitlines() if line not in rules)


def right(case, run):
    changed = run["changed_claims"]
    return ([c["id"] for c in changed] == [case["claim"]] and changed[0]["status"] == STATUS[case["decision"]]
            and abs((changed[0]["credit_gbp"] or 0) - case["credit_gbp"]) <= 0.5)


def settle(job):
    label, case = job
    version = {"name": label, "model": MODEL, "instructions": variants[label] + "\n\n" + HANDBOOK}
    return ask_with(version, case["question"])


jobs = [(label, case) for label in variants for case in claims for _ in range(RUNS)]
results = []
with ThreadPoolExecutor(WORKERS) as pool:
    for (label, case), run in zip(jobs, pool.map(settle, jobs)):
        results.append({"variant": label, "case": case["id"], "right": right(case, run), "reply": run["reply"],
                         "cost_usd": run["cost_usd"]})
        print(f"  Settling claims: {len(results)}/{len(jobs)}", end="\r")
print(" " * 50, end="\r")

print(f"{MODEL}, settling the golden set's {len(claims)} claims {RUNS} times with each prompt\n")
for label in variants:
    mine = [r for r in results if r["variant"] == label]
    wrong = sorted({r["case"] for r in mine if not r["right"]})
    print(f"  {sum(r['right'] for r in mine):>2}/{len(mine)}  {label:60}" + (f" wrong: {', '.join(wrong)}" if wrong else ""))

(OUTPUT / "results.json").write_text(json.dumps(results, indent=2, ensure_ascii=False))
