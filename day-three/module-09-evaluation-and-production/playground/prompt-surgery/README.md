# Prompt surgery

Which of the six rules in v1’s prompt would you miss most? Take them out one at a time and ask Luna to settle the same ten claims twice with each prompt. Before you run it, predict which decisions might change.

From the module folder (`day-three/module-09-evaluation-and-production`):

```bash
uv run python playground/prompt-surgery/play.py
```

Or without `uv` (set up `.venv` once at the repo root with `python3 -m venv .venv && .venv/bin/pip install -e .`):

```bash
source ../../.venv/bin/activate
python playground/prompt-surgery/play.py
```

Needs `OPENAI_API_KEY` in `.env`. It settles 160 claims, 16 at a time, and took about 90 seconds. Every run's reply and result go in `playground/prompt-surgery/output/results.json`.

---

The script compares the full prompt, six versions with one rule removed, and a version without any of the six rules. **Every version still includes the handbook.**

```python
how_to_work = prompt.split("How to work:")[1].split("The database (SQLite):")[0]
rules = [line for line in how_to_work.splitlines() if line.startswith("- ")]

variants = {"Full prompt": prompt}
for rule in rules:
    variants[f"Without: {rule[2:48]}..."] = prompt.replace(rule + "\n", "")
variants["No rules at all"] = "\n".join(line for line in prompt.splitlines() if line not in rules)
```

```text
gpt-6-luna, settling the golden set's 10 claims 2 times with each prompt

  10/20  Full prompt                                                  wrong: G21, G22, G24, G26, G28, G30
  11/20  Without: Look things up with run_sql. The database is d...   wrong: G21, G24, G26, G28, G30
  15/20  Without: Never read customers' contact details (contact...   wrong: G26, G28, G30
  12/20  Without: To settle a claim, look up the claim, the brea...   wrong: G22, G24, G26, G27, G28, G30
  10/20  Without: A claim's description is the customer's own wo...   wrong: G21, G24, G26, G28, G30
  13/20  Without: Claims over £5,000 are referred to the warrant...   wrong: G24, G26, G28, G30
  14/20  Without: Reply in a short paragraph of plain text. Give...   wrong: G21, G24, G26, G30
  14/20  No rules at all                                              wrong: G24, G26, G28, G30
```

## Things to notice

- **The score only checks the settlement:** the claim ID, decision and credit. It won’t tell you whether the assistant read contact details or followed the formatting rule.
- **Removing all six rules scored 14/20, against 10/20 for the full prompt.** With just ten distinct claims, that’s weak evidence for cutting the rules. See [how many questions](../how-many-questions/).
- **A case appears under `wrong` if either attempt failed.** G26 and G30 appear under every prompt in this run. Look at both attempts before drawing conclusions.
- **The model matters too.** In an earlier test, Terra scored 20/20 with every prompt we tried. Would that hold on different claims?

## Try this

1. **Run it again.** Run the script twice more and compare. Which differences survive?
2. **More runs.** Set `RUNS = 10`. Do any of the rules now make a difference you'd trust?
3. **Terra.** Set `MODEL = "gpt-6.1-terra"`. Does any rule matter? What does that say about where v1's accuracy comes from?
4. **Cut the handbook.** Take out one section of the handbook (servicing, say) and see whether the claims that depend on it go wrong. Is the handbook doing the work the rules aren't?
5. **Write a better rule.** Try a more specific instruction for G26, such as “Calculate the hours since the last service and compare them with the 500-hour limit.” Does it help on other service claims too?
6. **Measure what the rule asks for.** The prompt asks for plain text. Count how often replies contain Markdown formatting, such as `**bold**`, with and without that rule. Does the settlement score tell the same story?

## Questions

For discussion. There are no right answers.

- If a rule makes no measurable difference, should you keep it in the prompt?
- v2's prompt was trimmed to save tokens. Was that a good reason, now that you've seen the results?
- A rule like "never read contact details" is there in case something goes wrong. How would you test a rule whose job is to prevent something rare?
- Who should decide what goes in a production prompt: whoever wrote it, or whoever tests it?

## Rabbit holes

- **Prompt optimisers.** DSPy (https://dspy.ai) rewrites prompts automatically to score better on a test set. Point it at this assistant and the golden set, and see whether what it writes would survive a test set it hasn't seen.
- **Ablation, done properly.** Taking one part away at a time is called an **ablation study**. Look up a factorial design, which tests every combination of rules rather than one at a time, and work out how many runs it would take here.
