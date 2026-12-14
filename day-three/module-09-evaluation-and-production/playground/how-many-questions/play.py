# How many questions — how often does a small test pick the worse assistant?
# Run from the module folder: uv run python playground/how-many-questions/play.py
#                         or: source ../../.venv/bin/activate && python playground/how-many-questions/play.py
#
# To play: change how good the two assistants really are, and the sizes of test set to try.
# No API calls: it imagines the assistants answering, so it runs in a few seconds.

import json
import random
import statistics
from pathlib import Path

HERE = Path(__file__).parent
OUTPUT = HERE / "output"
OUTPUT.mkdir(exist_ok=True)

BETTER = 0.90  # how often the better assistant is really right
WORSE = 0.85  # how often the worse one is
SIZES = [10, 30, 100, 300, 1000]  # test sets to try
TRIALS = 2000  # imaginary test runs at each size
SEED = 1

rng = random.Random(SEED)


def one_test(size):
    # Each assistant answers every question once; True means right.
    return [rng.random() < BETTER for _ in range(size)], [rng.random() < WORSE for _ in range(size)]


def excludes_zero(better, worse):
    # Optional extra: does an approximate 95% interval for the gap exclude a tie?
    if len(better) < 2:
        return False
    differences = [b - w for b, w in zip(better, worse)]
    mean = statistics.mean(differences)
    error = statistics.stdev(differences) / len(differences) ** 0.5
    return abs(mean) > 1.96 * error


print(f"The better assistant is right {BETTER:.0%} of the time, the worse one {WORSE:.0%}.")
print(f"Each size of test set is tried {TRIALS:,} times.\n")
print(f"  {'questions':>10}{'picks the better':>18}{'a tie':>8}{'picks the worse':>17}")
results = []
for size in SIZES:
    better_wins = ties = worse_wins = clear_gaps = 0
    for _ in range(TRIALS):
        better, worse = one_test(size)
        gap = sum(better) - sum(worse)
        better_wins += gap > 0
        ties += gap == 0
        worse_wins += gap < 0
        clear_gaps += excludes_zero(better, worse)
    row = {"questions": size, "picks the better": better_wins / TRIALS, "a tie": ties / TRIALS,
           "picks the worse": worse_wins / TRIALS, "interval excludes zero": clear_gaps / TRIALS}
    results.append(row)
    print(f"  {size:>10,}{row['picks the better']:>18.0%}{row['a tie']:>8.0%}{row['picks the worse']:>17.0%}")

(OUTPUT / "results.json").write_text(json.dumps({"better": BETTER, "worse": WORSE, "results": results}, indent=2))
