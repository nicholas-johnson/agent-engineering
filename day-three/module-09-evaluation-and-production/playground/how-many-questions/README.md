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

Needs nothing: there are no API calls, and it runs in about two seconds. The results go in `playground/how-many-questions/output/results.json`.

---

Each answer is an independent coin flip, weighted by the assistant’s success rate. The script repeats each test 2,000 times. The last column, “sure of a difference”, counts how often an approximate **95% confidence interval** for the gap excludes zero. It uses a standard error rather than demo 6’s resampling method. The approximation is less reliable for small test sets.

```python
BETTER = 0.90  # how often the better assistant is really right
WORSE = 0.85  # how often the worse one is
SIZES = [10, 30, 100, 300, 1000]
```

```text
The better assistant is right 90% of the time, the worse one 85%.
Each size of test set is tried 2,000 times.

   questions  picks the better   a tie  picks the worse  sure of a difference
          10               49%     26%              25%                    9%
          30               64%     15%              21%                   11%
         100               82%      5%              13%                   18%
         300               97%      1%               3%                   46%
       1,000              100%      0%               0%                   93%
```

## Things to notice

- **With 30 questions**, the size of our golden set, the worse assistant won about one time in five.
- **Winning and showing a clear difference are separate things.** With 300 questions, the better assistant won 97% of the time, but the interval excluded zero only 46% of the time.
- **With 1,000 questions**, the interval excluded zero in 93% of these simulations. That’s a result for this particular example, not a minimum test size. For ideas on building larger sets, see [synthetic questions](../synthetic-questions/).
- **Real questions aren't coin flips.** Some are easy for both assistants and some are hard for both. Comparing the same questions (a **paired** comparison, as demo 6 does) takes advantage of that, so real test sets often need fewer questions than this.

## Try this

1. **A bigger gap.** Set `WORSE = 0.70`. How many questions do you need now?
2. **Near the top.** Try `BETTER = 0.99` and `WORSE = 0.97`. Is a two-point gap easier or harder to see near 100%?
3. **Run each question more than once.** Answer every question three times and use the average. Does it help as much as three times the questions?
4. **Easy and hard questions.** Give each question a difficulty shared by both assistants. How does that change the last column?
5. **Find the size.** What’s the smallest test set that detects the five-point gap in at least 80% of trials? The chance of detecting a real difference is called the test’s **power**.

## Questions

For discussion. There are no right answers.

- If a test set of 30 can't tell a five-point difference, what is it good for?
- A team says "v2 scored 2% higher, ship it." What would you ask them?
- Is a five-point difference on a warranty desk big or small? Who decides?
- When is it better to run fewer questions many times, rather than many questions once?

## Further reading

- **Miller, E. (2024). "Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations."** arXiv:2411.00640. https://arxiv.org/abs/2411.00640. Section 4.2, "Paired analysis", explains why comparing two models on the same questions needs fewer of them, and Section 5, "Power analysis", works out how many you need.
