# Build your own golden test — write the answer key, then test the grader.
# Run from the module folder: uv run python playground/build-a-golden-test/play.py
#                         or: source ../../.venv/bin/activate && python playground/build-a-golden-test/play.py
#
# To play: finish the two graders, then find a reply that fools one of them.
# Use saved replies while you edit. LIVE = True asks both versions again.

import json
import sys
from pathlib import Path

HERE = Path(__file__).parent
OUTPUT = HERE / "output"
OUTPUT.mkdir(exist_ok=True)
LIVE = False

QUESTIONS = {
    "price": "What is the total list price of two T85-C chisels? Give the total in pounds.",
    "choice": "We need to break asphalt with a 19.9 t excavator. Give the breaker model and tool steel part number.",
    "claim": "Please settle C-1045. The valve repair quote is £2,900. Do we owe the customer that much?",
}


def grade_price(run):
    # Two 85 mm chisels at £290 each. Can you fool this first attempt?
    return "580" in run["reply"]


def grade_choice(run):
    # TODO: look up the weight range and the shape for asphalt. Check the model and part number.
    return None


def grade_claim(run):
    # TODO: check which rows changed, the decision and the credit. Don't trust the reply.
    return None


GRADERS = {"price": grade_price, "choice": grade_choice, "claim": grade_claim}

# Handwritten test inputs for your grader, not answers from either agent.
CHECKS = [
    ("price", {"reply": "The total is £580.", "changed_claims": []}, True),
    ("price", {"reply": "The total is £1580.", "changed_claims": []}, False),
]


def collect():
    sys.path.insert(0, str(HERE.parent.parent / "data" / "kerrick"))
    from assistant import ask

    runs = []
    for case, question in QUESTIONS.items():
        for version in ("v1", "v2"):
            print(f"Asking {version}: {case}")
            run = ask(version, question)
            runs.append({"case": case, "version": version, "question": question, "reply": run["reply"],
                         "changed_claims": run["changed_claims"]})
    return runs


grades = {True: "pass", False: "fail", None: "not graded"}
print("Checking your graders:")
for case, example, expected in CHECKS:
    actual = GRADERS[case](example)
    print(f"  {case}: expected {grades[expected]}, got {grades[actual]} — {example['reply']}")

runs = collect() if LIVE else json.loads((HERE / "replies.json").read_text())
print("\nGrading fresh replies:" if LIVE else "\nGrading saved replies:")
for run in runs:
    case = run["case"]
    if run["question"] != QUESTIONS[case]:
        raise ValueError(f"The saved reply for {case} answers a different question. Set LIVE = True.")
    result = GRADERS[case](run)
    run["grade"] = grades[result]
    print(f"  {case:7} {run['version']}: {run['grade']}")

(OUTPUT / "results.json").write_text(json.dumps(runs, indent=2, ensure_ascii=False))
