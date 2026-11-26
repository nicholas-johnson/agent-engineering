# How many questions

Demo 6 found that v1 and v2 really are different, because the gap was big: 15 points. Most changes you'll test are smaller than that. Here two imaginary assistants, one right 90% of the time and one right 85%, answer test sets of different sizes, two thousand times over. You'll see how often a test set picks the better one, and how often it's sure there's a difference at all.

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

Each imaginary question is a coin flip, weighted by how good the assistant is. "Sure of a difference" uses the interval from demo 6, worked out with a shortcut (the standard error of the differences, question by question) instead of resampling, so that two thousand trials run in a moment:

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

- **Thirty questions pick the worse assistant one time in five.** That's the size of the golden set. With a five-point gap, a test set that size is close to a coin toss.
- **Picking the better one isn't the same as being sure.** At 300 questions, the better assistant scored higher 97% of the time, but the interval was clear of zero less than half the time. Most of those wins would look like noise.
- **It takes about a thousand questions** to be sure of a five-point difference. Writing a thousand golden questions by hand is a lot of work, which is why templates and generated questions are tempting (see [synthetic-questions](../synthetic-questions/)).
- **Real questions aren't coin flips.** Some are easy for both assistants and some are hard for both. Comparing the same questions (a **paired** comparison, as demo 6 does) takes advantage of that, so real test sets often need fewer questions than this.

## Try this

1. **A bigger gap.** Set `WORSE = 0.70`. How many questions do you need now?
2. **Near the top.** Try `BETTER = 0.99` and `WORSE = 0.97`. Is a two-point gap easier or harder to see near 100%?
3. **Run each question more than once.** Answer every question three times and use the average. Does it help as much as three times the questions?
4. **Easy and hard questions.** Give each question its own difficulty, shared by both assistants, so they tend to be right and wrong on the same questions. How does that change "sure of a difference"?
5. **Find the size.** Change the script to search for the smallest test set that is sure of the difference 80% of the time. That 80% is called the test's **power**.

## Questions

For discussion. There are no right answers.

- If a test set of 30 can't tell a five-point difference, what is it good for?
- A team says "v2 scored 2% higher, ship it." What would you ask them?
- Is a five-point difference on a warranty desk big or small? Who decides?
- When is it better to run fewer questions many times, rather than many questions once?

## Further reading

- **Miller, E. (2024). "Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations."** arXiv:2411.00640. https://arxiv.org/abs/2411.00640. Section 4.2, "Paired analysis", explains why comparing two models on the same questions needs fewer of them, and Section 5, "Power analysis", works out how many you need.
