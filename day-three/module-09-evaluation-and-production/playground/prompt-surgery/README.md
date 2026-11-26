# Prompt surgery

v1's prompt has six rules under "How to work", and v2 dropped four of them to save tokens. Demo 8 found that putting them back didn't rescue Luna. Here you take the prompt apart properly: each rule is removed in turn, and one more version has none at all. Luna settles the golden set's ten claims twice with each version of the prompt, and you'll see which rules it needs.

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

Each version is v1's prompt with one bullet point taken out, given to the assistant through `ask_with`, which runs a version made in code instead of one from a file:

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

- **No rules at all did better than the full prompt:** 14 against 10. Before you delete the rules, look at the next point.
- **This is mostly noise.** Twenty runs each, on ten claims, can't tell 10 from 14 apart: [how-many-questions](../how-many-questions/) shows why. Run it again and the order changes. An earlier run of this script had the full prompt at 11 and no rules at 14, but the rules in between came out differently.
- **The same claims go wrong every time.** G26 (the overdue service) and G30 (the tool steel fitted 208 hours before it broke, with a note asking for approval) are wrong under every prompt. Luna's trouble with those is in the model, not the wording.
- **With Terra, it all goes away.** We ran an earlier version of this script with `MODEL = "gpt-6.1-terra"`: every prompt it tried, including no rules at all, settled 20 of 20. The handbook was enough. Rules in a prompt can matter a lot for one model and not at all for another.

## Try this

1. **Run it again.** Run the script twice more and compare. Which differences survive?
2. **More runs.** Set `RUNS = 10`. Do any of the rules now make a difference you'd trust?
3. **Terra.** Set `MODEL = "gpt-6.1-terra"`. Does any rule matter? What does that say about where v1's accuracy comes from?
4. **Cut the handbook.** Take out one section of the handbook (servicing, say) and see whether the claims that depend on it go wrong. Is the handbook doing the work the rules aren't?
5. **Write a better rule.** G26 and G30 always fail with Luna. Write a rule aimed at them, such as "Work out the hours since the last service before anything else", and see whether it helps.
6. **The injection rule, tested properly.** The description rule is there for injected claims, but only G30 has one. Add the three injected claims from demo 8 and see whether taking the rule out matters then.

## Questions

For discussion. There are no right answers.

- If a rule makes no measurable difference, should you keep it in the prompt?
- v2's prompt was trimmed to save tokens. Was that a good reason, now that you've seen the results?
- A rule like "never read contact details" is there in case something goes wrong. How would you test a rule whose job is to prevent something rare?
- Who should decide what goes in a production prompt: whoever wrote it, or whoever tests it?

## Rabbit holes

- **Prompt optimisers.** DSPy (https://dspy.ai) rewrites prompts automatically to score better on a test set. Point it at this assistant and the golden set, and see whether what it writes would survive a test set it hasn't seen.
- **Ablation, done properly.** Taking one part away at a time is called an **ablation study**. Look up a factorial design, which tests every combination of rules rather than one at a time, and work out how many runs it would take here.
