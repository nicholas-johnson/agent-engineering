# Run from the module folder: uv run python demo/01_try_it.py

import json
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()

HERE = Path(__file__).parent
DATA = HERE.parent / "data"
OUTPUT = HERE / "output"
OUTPUT.mkdir(exist_ok=True)

# The assistant under test lives in data/kerrick/. The demos test it; they don't contain it.
sys.path.insert(0, str(DATA / "kerrick"))
from assistant import ask  # noqa: E402

QUESTION = (
    "Claim C-1042 from Dunmore Aggregates: the chisel on breaker K20-0417 snapped after 40 hours. "
    "Is it covered, and what do we owe them? Settle it."
)
VERSIONS = ["v1", "v2"]


def short(step):
    detail = step["args"].get("query") or json.dumps(step["args"])
    return f"{step['tool']}: {' '.join(detail.split())[:90]}"


with ThreadPoolExecutor() as pool:
    runs = list(pool.map(lambda version: ask(version, QUESTION), VERSIONS))
(OUTPUT / "01_try_it.json").write_text(json.dumps(runs, indent=2))

print(f"Staff: {QUESTION}")
for run in runs:
    print(f"\n{run['version']} ({run['model']})")
    for step in run["steps"]:
        print(f"  [tool] {short(step)}")
    print(f"  {run['reply']}")
    print(f"  Cost ${run['cost_usd']:.4f}, {run['seconds']:.0f} seconds")
