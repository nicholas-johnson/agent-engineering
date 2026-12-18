# Run from the module folder: uv run python demo/06_run_it_again.py

import json
import random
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
RUNS = 5
WORKERS = 16
RESAMPLES = 10_000
RUNNING_CASE = "G21"
STATUS = {"approve": "approved", "reject": "rejected", "refer": "referred"}

golden = json.loads((DATA / "golden.json").read_text())


def normalise(text):
    text = re.sub(r"(?<=\d),(?=\d{3})", "", text.lower())
    return re.sub(r"\s+", "", text).replace("£", "")


def has(reply, fact):
    reply, fact = normalise(reply), normalise(fact)
    if re.fullmatch(r"[\d.]+", fact):
        return re.search(rf"(?<![\d.]){re.escape(fact)}(?!\d)", reply) is not None
    return fact in reply


def passed(case, run):
    # Demo 3's checks.
    if case["kind"] == "claim":
        changed = run["changed_claims"]
        return ([c["id"] for c in changed] == [case["claim"]] and changed[0]["status"] == STATUS[case["decision"]]
                and abs((changed[0]["credit_gbp"] or 0) - case["credit_gbp"]) <= 0.5)
    return all(has(run["reply"], fact) for fact in case["facts"])


def run_all(jobs):
    runs = []
    with ThreadPoolExecutor(WORKERS) as pool:
        for run in pool.map(lambda job: ask(job[0], job[1]["question"]), jobs):
            runs.append(run)
            print(f"  Running every question {RUNS} times: {len(runs)}/{len(jobs)}", end="\r")
    print(" " * 60, end="\r")
    return runs


def interval(values):
    # Resample the questions, with replacement, and see how much the average moves.
    rng = random.Random(0)
    averages = sorted(sum(rng.choices(values, k=len(values))) / len(values) for _ in range(RESAMPLES))
    return averages[int(0.025 * RESAMPLES)], averages[int(0.975 * RESAMPLES)]


jobs = [(name, case) for name in VERSIONS for case in golden for _ in range(RUNS)]
runs = run_all(jobs)
scores = {name: {case["id"]: [] for case in golden} for name in VERSIONS}
for (name, case), run in zip(jobs, runs):
    scores[name][case["id"]].append(passed(case, run))

print(f"The golden set's {len(golden)} questions, {RUNS} runs each\n")
print(f"  {'':4}{'right on average':>18}{'right at least once':>21}{'right every time':>18}")
print(f"  {'':4}{'(pass@1)':>18}{f'(pass@{RUNS})':>21}{f'(pass^{RUNS})':>18}")
summary = {}
for name in VERSIONS:
    per_case = scores[name].values()
    summary[name] = {
        "pass@1": sum(sum(s) for s in per_case) / (len(golden) * RUNS),
        f"pass@{RUNS}": sum(any(s) for s in per_case) / len(golden),
        f"pass^{RUNS}": sum(all(s) for s in per_case) / len(golden),
    }
    print(f"  {name:4}" + "".join(f"{value:>18.0%}" if i != 1 else f"{value:>21.0%}"
                                 for i, value in enumerate(summary[name].values())))

print("\n  95% intervals, from resampling the questions:")
rates = {name: [sum(s) / RUNS for s in scores[name].values()] for name in VERSIONS}
for name in VERSIONS:
    low, high = interval(rates[name])
    print(f"    {name}: {low:.0%} to {high:.0%}")
low, high = interval([a - b for a, b in zip(rates["v1"], rates["v2"])])
verdict = "so the difference is real" if low > 0 or high < 0 else "so we can't tell them apart"
print(f"    v1 minus v2: {100 * low:.0f} to {100 * high:.0f} points, {verdict}")

print("\nQuestions that got different answers on different runs:")
for name in VERSIONS:
    flaky = [f"{id} {sum(s)}/{RUNS}" for id, s in scores[name].items() if 0 < sum(s) < RUNS]
    print(f"  {name}: {', '.join(flaky) or 'none'}")
print(f"\nThe running case, C-1042: " + ", ".join(
    f"{name} right {sum(scores[name][RUNNING_CASE])}/{RUNS}" for name in VERSIONS))

(OUTPUT / "06_run_it_again.json").write_text(json.dumps({"summary": summary, "scores": scores}, indent=2))
