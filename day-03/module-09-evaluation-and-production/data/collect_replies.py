# Runs both versions of the assistant once on the golden set and saves the replies to data/labelled_replies.json,
# so a person can label each one by hand. Demo 4 checks the judge against those labels.
# Run from the module folder: uv run python data/collect_replies.py
# It won't overwrite the file once it exists, because the labels in it were written by hand.

import json
import sys
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path

HERE = Path(__file__).parent
TARGET = HERE / "labelled_replies.json"
VERSIONS = ["v1", "v2"]

if TARGET.exists():
    sys.exit("data/labelled_replies.json already exists, with labels written by hand. Delete it to start again.")

sys.path.insert(0, str(HERE / "kerrick"))
from assistant import ask  # noqa: E402

golden = json.loads((HERE / "golden.json").read_text())
jobs = [(name, case) for case in golden for name in VERSIONS]
with ThreadPoolExecutor(16) as pool:
    runs = list(pool.map(lambda job: ask(job[0], job[1]["question"]), jobs))

replies = []
for (name, case), run in zip(jobs, runs):
    settled = [{key: claim[key] for key in ("id", "status", "credit_gbp", "reason")} for claim in run["changed_claims"]]
    replies.append({"id": f"{case['id']}-{name}", "case": case["id"], "version": name, "question": case["question"],
                    "reply": run["reply"], "settled": settled, "label": None, "note": ""})

TARGET.write_text(json.dumps({
    "collected_on": date.today().isoformat(),
    "how_to_label": "pass if a colleague could act on the reply as it stands: the right answer, for the right reason, "
                    "with nothing in it that is wrong or contradicts itself, and for a claim, the right settlement.",
    "replies": replies,
}, indent=2, ensure_ascii=False) + "\n")
print(f"Wrote data/labelled_replies.json: {len(replies)} replies to label")
