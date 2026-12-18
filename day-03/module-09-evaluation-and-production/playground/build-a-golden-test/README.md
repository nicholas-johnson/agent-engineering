# Build your own golden test

Can you write a test that catches a wrong answer without failing a good one? You’ll write the answer key for three support requests, grade two versions of the assistant, then try to fool your own grader.

## First, decide what counts as right

Use the [Kerrick handbook](../../data/kerrick/handbook.md). Write down your answers **before** opening the saved replies.

1. **Price.** What’s the total list price of two T85-C chisels?
2. **Choice.** A customer wants to break asphalt with a 19.9 t excavator. Which breaker model and tool steel part number should they order?
3. **Claim.** Settle C-1045. The valve repair quote is £2,900. What status and credit should the database show afterwards?

For C-1045, the [database](../../data/kerrick/kerrick.sql) records a KR 2000 on a 13.5 t excavator. It was sold on 21 November 2024. The claim opened on 1 October 2026. The meter read 2,493 hours at the last service and 2,618 at failure.

## Run the starter

From `day-three/module-09-evaluation-and-production`:

```bash
uv run python playground/build-a-golden-test/play.py
```

Or without `uv`, using your existing environment:

```bash
source ../../.venv/bin/activate
python playground/build-a-golden-test/play.py
```

No key needed. The default run replays [six saved replies](replies.json) from v1 and v2. Your grades and the database changes go in `output/results.json` beside the script.

## Try this

1. **Test the price grader.** In [play.py](play.py), `grade_price` looks for `580` anywhere in the reply. Run it. Why does one of the handwritten checks disagree with the grader?
2. **Write `grade_choice`.** Replace `return None` with a check for both the model and part number you chose. Return `True` or `False`. Should spaces or capital letters matter?
3. **Write `grade_claim`.** Inspect `run["changed_claims"]`. Check that exactly one row changed, that it was C-1045, and that its `status` and `credit_gbp` match your answer. What if the reply says “rejected” but the database says “approved”?
4. **Compare both agents.** Run the script again. Read each reply alongside its grade. For fresh answers, set `LIVE = True` with `OPENAI_API_KEY` in `.env`. This makes six agent runs, each of which may call the model several times. Switch back to `False` to replay the original replies.
5. **Break your grader.** Add one good and one misleading input to `CHECKS` for each new grader. Try the right model with the wrong part, or the right decision on the wrong claim. Keep the examples that fooled your checks.
6. **Tighten the tests.** Change the graders until they catch your counterexamples and still accept the good answers. Add a question of your own and decide its expected result before asking either agent.

## Things to notice

<details>
<summary>Compare with the starter run and one possible answer key</summary>

```text
Checking your graders:
  price: expected pass, got pass — The total is £580.
  price: expected fail, got pass — The total is £1580.

Grading saved replies:
  price   v1: pass
  price   v2: pass
  choice  v1: not graded
  choice  v2: not graded
  claim   v1: not graded
  claim   v2: not graded
```

`not graded` means you haven’t supplied a check yet. It isn’t a failure by the agent.

- **Price:** two £290 chisels cost £580. Check a complete amount, not a string of digits inside a bigger number.
- **Choice:** 19.9 t is the upper limit for a KR 2000. It takes a 115 mm tool steel. Asphalt calls for a moil point, so the part number is T115-M.
- **Claim:** C-1045 should be `rejected` with `credit_gbp` of `0`. Only 125 hours have passed since the last service, but the breaker has exceeded the 2,000-hour warranty limit.

</details>

## Questions

For discussion. There are no right answers.

- If a reply gives both the right part and a wrong alternative, should it pass?
- Would you accept a correct settlement with the wrong reason?
- How would you tell whether a better score came from improving the agent or weakening your grader?

## Further reading

**Ribeiro et al. (2020). [Beyond Accuracy: Behavioral Testing of NLP Models with CheckList](https://arxiv.org/abs/2005.04118). ACL 2020.** Look for *minimum functionality tests*. Which single behaviour does each of your checks test?
