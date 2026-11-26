# How many questions — how big a test set has to be before it can tell two assistants apart.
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


def sure(better, worse):
    # A 95% interval on the difference, question by question. "Sure" means it doesn't include zero.
    differences = [b - w for b, w in zip(better, worse)]
    mean = statistics.mean(differences)
    error = statistics.stdev(differences) / len(differences) ** 0.5 if len(set(differences)) > 1 else 0
    return mean - 1.96 * error > 0 or mean + 1.96 * error < 0


print(f"The better assistant is right {BETTER:.0%} of the time, the worse one {WORSE:.0%}.")
print(f"Each size of test set is tried {TRIALS:,} times.\n")
print(f"  {'questions':>10}{'picks the better':>18}{'a tie':>8}{'picks the worse':>17}{'sure of a difference':>22}")
results = []
for size in SIZES:
    better_wins = ties = worse_wins = certain = 0
    for _ in range(TRIALS):
        better, worse = one_test(size)
        better_wins += sum(better) > sum(worse)
        ties += sum(better) == sum(worse)
        worse_wins += sum(better) < sum(worse)
        certain += sure(better, worse)
    row = {"questions": size, "picks the better": better_wins / TRIALS, "a tie": ties / TRIALS,
           "picks the worse": worse_wins / TRIALS, "sure of a difference": certain / TRIALS}
    results.append(row)
    print(f"  {size:>10,}{row['picks the better']:>18.0%}{row['a tie']:>8.0%}{row['picks the worse']:>17.0%}"
          f"{row['sure of a difference']:>22.0%}")

(OUTPUT / "results.json").write_text(json.dumps({"better": BETTER, "worse": WORSE, "results": results}, indent=2))
