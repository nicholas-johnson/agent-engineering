# Run from the module folder: uv run python demo/03_golden_tests.py

import json
import re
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
from assistant import ask  # noqa: E402

VERSIONS = ["v1", "v2"]
KINDS = ["spec", "selection", "data", "claim"]
WORKERS = 16
STATUS = {"approve": "approved", "reject": "rejected", "refer": "referred"}

test_sets = {
    "Golden set, written by hand": json.loads((DATA / "golden.json").read_text()),
    "Large set, from templates": json.loads((DATA / "cases.json").read_text()),
}


def normalise(text):
    # Lower case, no spaces, no pound signs, and no commas inside numbers: "£2,550" becomes "2550".
    text = re.sub(r"(?<=\d),(?=\d{3})", "", text.lower())
    return re.sub(r"\s+", "", text).replace("£", "")


def has(reply, fact):
    reply, fact = normalise(reply), normalise(fact)
    if re.fullmatch(r"[\d.]+", fact):
        return re.search(rf"(?<![\d.]){re.escape(fact)}(?!\d)", reply) is not None
    return fact in reply


def grade(case, run):
    # A claim is graded on what ended up in the database; anything else, on the facts in the reply.
    if case["kind"] == "claim":
        changed = run["changed_claims"]
        if [claim["id"] for claim in changed] != [case["claim"]]:
            return False, f"changed {len(changed)} claims"
        claim = changed[0]
        if claim["status"] != STATUS[case["decision"]]:
            return False, f"{claim['status']}, should be {STATUS[case['decision']]}"
        if abs((claim["credit_gbp"] or 0) - case["credit_gbp"]) > 0.5:
            return False, f"credited £{claim['credit_gbp']:g}, should be £{case['credit_gbp']:g}"
        return True, f"{claim['status']}, £{claim['credit_gbp']:g}"
    missing = [fact for fact in case["facts"] if not has(run["reply"], fact)]
    return not missing, f"missing {', '.join(missing)}" if missing else "has every fact"


def run_all(jobs, label):
    runs = []
    with ThreadPoolExecutor(WORKERS) as pool:
        for run in pool.map(lambda job: ask(job[0], job[1]["question"]), jobs):
            runs.append(run)
            print(f"  {label}: {len(runs)}/{len(jobs)}", end="\r")
    print(" " * 60, end="\r")
    return runs


results = {}
for title, cases in test_sets.items():
    jobs = [(name, case) for name in VERSIONS for case in cases]
    runs = run_all(jobs, title)
    results[title] = []
    for (name, case), run in zip(jobs, runs):
        passed, why = grade(case, run)
        results[title].append({"case": case["id"], "kind": case["kind"], "version": name, "passed": passed,
                               "why": why, "question": case["question"], "run": run})

for title, graded in results.items():
    count = len(graded) // len(VERSIONS)
    print(f"\n{title}: {count} questions")
    print(f"  {'':4}" + "".join(f"{kind:>11}" for kind in KINDS) + f"{'all':>11}{'cost each':>12}")
    for name in VERSIONS:
        mine = [r for r in graded if r["version"] == name]
        cells = []
        for kind in KINDS + ["all"]:
            some = [r for r in mine if kind in (r["kind"], "all")]
            cells.append(f"{sum(r['passed'] for r in some)}/{len(some)}")
        cost = sum(r["run"]["cost_usd"] for r in mine) / len(mine)
        print(f"  {name:4}" + "".join(f"{cell:>11}" for cell in cells) + f"{'$' + format(cost, '.4f'):>12}")

print("\nThe running case, C-1042, should be rejected:")
for r in results["Golden set, written by hand"]:
    if r["case"] == "G21":
        print(f"  {r['version']}: {'pass' if r['passed'] else 'FAIL'} ({r['why']})")

(OUTPUT / "03_golden_tests.json").write_text(json.dumps(results, indent=2, ensure_ascii=False))
