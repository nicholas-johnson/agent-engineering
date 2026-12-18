# How many questions do we need?

In demo 6, v1 beat v2 by 15 percentage points. How easy would it be to spot a smaller gap? Here we simulate two assistants, one right 90% of the time and the other 85%. Try predicting how often a test of just 30 questions will pick the better one.

From the module folder (`day-three/module-09-evaluation-and-production`):

```bash
uv run python playground/how-many-questions/play.py
```

Or without `uv` (set up `.venv` once at the repo root with `python3 -m venv .venv && .venv/bin/pip install -e .`):

```bash
source ../../.venv/bin/activate
python playground/how-many-questions/play.py
```

No API key needed. The results go in `playground/how-many-questions/output/results.json`.

---

Each answer is an independent coin flip, weighted by the assistant’s success rate. The script repeats each test 2,000 times. Each time, we pick whichever assistant got more questions right, or record a tie.

```python
BETTER = 0.90  # how often the better assistant is really right
WORSE = 0.85  # how often the worse one is
SIZES = [10, 30, 100, 300, 1000]
```

```text
The better assistant is right 90% of the time, the worse one 85%.
Each size of test set is tried 2,000 times.

   questions  picks the better   a tie  picks the worse
          10               49%     26%              25%
          30               64%     15%              21%
         100               82%      5%              13%
         300               97%      1%               3%
       1,000              100%      0%               0%
```

## Things to notice

- **With 30 questions**, the size of our golden set, the worse assistant won about one time in five.
- **The percentages are rounded.** At 1,000 questions the better assistant won 99.9% of the time. Open the JSON file to see how often it still lost.
- **Real questions aren't coin flips.** Some are easy for both assistants and some are hard for both. Comparing the same questions (a **paired** comparison, as demo 6 does) takes advantage of that, so real test sets often need fewer questions than this.

## Try this

1. **A bigger gap.** Set `WORSE = 0.70`. How many questions do you need now?
2. **Near the top.** Try `BETTER = 0.99` and `WORSE = 0.97`. Is a two-point gap easier or harder to see near 100%?
3. **Run each question more than once.** Answer every question three times and use the average. Does it help as much as three times the questions?
4. **Easy and hard questions.** Give each question a difficulty shared by both assistants. How does that change the last column?
5. **Choose a budget.** What’s the smallest test set you’d trust if you could afford to pick the worse assistant at most once in twenty trials? How will you handle ties?

### Optional: a win or a clear lead?

Open `output/results.json` and compare `picks the better` with `interval excludes zero`. At 300 questions the better assistant won 97% of the trials, but only 46% showed a clear gap in either direction. The latter measure uses an approximate 95% interval based on the standard error of the paired differences. It can be unreliable with small samples.

## Questions

For discussion. There are no right answers.

- If a test set of 30 can't tell a five-point difference, what is it good for?
- A team says "v2 scored 2% higher, ship it." What would you ask them?
- Is a five-point difference on a warranty desk big or small? Who decides?
- When is it better to run fewer questions many times, rather than many questions once?

## Further reading

- **Miller, E. (2024). "Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations."** arXiv:2411.00640. https://arxiv.org/abs/2411.00640. Section 4.2, "Paired analysis", explains why comparing two models on the same questions needs fewer of them, and Section 5, "Power analysis", works out how many you need.
