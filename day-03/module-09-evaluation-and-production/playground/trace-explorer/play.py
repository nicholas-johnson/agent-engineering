# Trace explorer — a day of real traces from the support desk assistant, and what they say about time and money.
# Run from the module folder: uv run python playground/trace-explorer/play.py
#                         or: source ../../.venv/bin/activate && python playground/trace-explorer/play.py
#
# To play: change the alert thresholds, or add your own measure of the traces.
# No API calls: the traces are in traces.jsonl, next to this script.

import json
from pathlib import Path

HERE = Path(__file__).parent
OUTPUT = HERE / "output"
OUTPUT.mkdir(exist_ok=True)

SLOW = 10  # seconds: alert on anything slower
EXPENSIVE = 0.01  # dollars: alert on anything dearer
REQUESTS_A_DAY = 500  # to turn the averages into a monthly bill

traces = [json.loads(line) for line in (HERE / "traces.jsonl").read_text().splitlines()]
versions = sorted({t["version"] for t in traces})
kinds = ["spec", "selection", "data", "claim"]


def percentile(values, share):
    values = sorted(values)
    return values[min(len(values) - 1, int(share * len(values)))]


def mean(values):
    return sum(values) / len(values) if values else 0


print(f"{len(traces)} traces: {', '.join(f'{sum(t['version'] == v for t in traces)} from {v}' for v in versions)}\n")
print(f"  {'':4}{'typical':>9}{'slowest 5%':>12}{'slowest':>9}{'cost each':>11}{'a month':>10}{'calls each':>12}")
for version in versions:
    mine = [t for t in traces if t["version"] == version]
    seconds = [t["seconds"] for t in mine]
    cost = mean([t["cost_usd"] for t in mine])
    print(f"  {version:4}{percentile(seconds, 0.5):>8.1f}s{percentile(seconds, 0.95):>11.1f}s{max(seconds):>8.1f}s"
          f"{'$' + format(cost, '.4f'):>11}{'$' + format(cost * REQUESTS_A_DAY * 30, ',.0f'):>10}"
          f"{mean([t['model_calls'] for t in mine]):>12.1f}")

print("\nBy kind of question: typical seconds, and cost each")
print(f"  {'':4}" + "".join(f"{kind:>18}" for kind in kinds))
for version in versions:
    cells = []
    for kind in kinds:
        some = [t for t in traces if t["version"] == version and t["kind"] == kind]
        cells.append(f"{percentile([t['seconds'] for t in some], 0.5):.1f}s ${mean([t['cost_usd'] for t in some]):.4f}"
                     if some else "-")
    print(f"  {version:4}" + "".join(f"{cell:>18}" for cell in cells))

print("\nWhere the tokens go:")
for version in versions:
    mine = [t for t in traces if t["version"] == version]
    tokens_in, tokens_out = sum(t["input_tokens"] for t in mine), sum(t["output_tokens"] for t in mine)
    per_call = tokens_in / sum(t["model_calls"] for t in mine)
    print(f"  {version}: {tokens_in:,} in and {tokens_out:,} out; {per_call:,.0f} tokens sent with every model call")

alerts = [t for t in traces if t["seconds"] > SLOW or t["cost_usd"] > EXPENSIVE]
print(f"\nAlerts: {len(alerts)} traces slower than {SLOW} s or dearer than ${EXPENSIVE}")
for t in sorted(alerts, key=lambda t: -t["seconds"])[:5]:
    print(f"  {t['version']} {t['seconds']:.1f}s ${t['cost_usd']:.4f} {t['model_calls']} calls: {t['question'][:70]}")

(OUTPUT / "alerts.json").write_text(json.dumps(alerts, indent=2, ensure_ascii=False))
