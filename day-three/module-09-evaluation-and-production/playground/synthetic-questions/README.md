# Synthetic questions

Writing golden questions by hand is slow, and [how-many-questions](../how-many-questions/) shows you need a lot of them. So it's tempting to have a model write them. Here a model writes 20 new selection questions, each with its own answer, from the handbook. Code then checks every answer against the handbook's rules, and the assistant answers the questions that pass. You'll see how often a model's answer key is wrong, and what kind of question it writes.

From the module folder (`day-three/module-09-evaluation-and-production`):

```bash
uv run python playground/synthetic-questions/play.py
```

Or without `uv` (set up `.venv` once at the repo root with `python3 -m venv .venv && .venv/bin/pip install -e .`):

```bash
source ../../.venv/bin/activate
python playground/synthetic-questions/play.py
```

Needs `OPENAI_API_KEY` in `.env`. It took 16 seconds. Every question, its answer, the check and the assistant's reply go in `playground/synthetic-questions/output/questions.json`.

---

The writer returns each question with the weight and material it used, so code can work out the right answer from the handbook's rules and compare:

```python
def right_answer(item):
    # The handbook's rules, in code. None if the question goes beyond the handbook.
    model = next((m for m, spec in MODELS.items()
                  if spec["carrier"][0] <= item["carrier_weight_t"] <= spec["carrier"][1]), None)
    shape = SHAPES.get(item["material"].lower().strip().removesuffix("s"))
    ...
```

```text
gpt-6-luna wrote 20 questions, each with its own answer. Checked in code:
  answer right: 16
  answer wrong: 0
  beyond the handbook: 4
    4.2 t, layered limestone: said KR 700, T65-C. beyond the handbook
    27 t, hard granite: said KR 3500, T140-B. beyond the handbook
    5.95 t, limestone: said KR 700, T65-C. beyond the handbook

v2 answered the 16 questions whose answers were right: 15 right
  "My excavator weighs 1.2 t and I need to break concrete. Which breaker and tool steel should I buy?"
  "We have a 2.4-tonne carrier for breaking granite. What breaker and tool steel do you recommend?"
  "Which breaker and tool steel should we order for a 2.5 t excavator working on limestone?"
```

## Things to notice

- **The writer found a hole in the handbook.** A 5.95 t excavator fits no breaker: the KR 700 stops at 5.9 t and the KR 1200 starts at 6.0. The writer said KR 700 anyway. Was that right? The handbook doesn't say. A hard case written by a model found something no hand-written question had.
- **Two "beyond the handbook" results are the checker's fault.** "Layered limestone" and "hard granite" are in the handbook, in other words. The code that checks the answers is as brittle as demo 3's checks, so the checker needs testing too.
- **It wrote edge cases on purpose.** 2.4 t and 2.5 t sit either side of the KR 300 and KR 700 boundary, because the prompt asked for hard cases. But most questions follow one pattern, as in [messy-questions](../messy-questions/).
- **v2 got 15 of 16,** and the one it missed was right: "a 160 mm moil point tool steel" for asphalt, without the part number T160-M. That's demo 3's brittle check again.

## Try this

1. **More questions.** Set `HOW_MANY = 100`. Does the share of wrong answers change as the model writes more?
2. **A bigger writer.** Set `WRITER = "gpt-6.1-terra"`. Are its answer keys better, its questions harder, or both?
3. **Fix the checker.** Make `right_answer` handle "layered limestone" and "hard granite". How many words for materials does it take before every question is covered?
4. **Claims, not selection.** Ask for warranty claim scenarios instead (a breaker's age, hours, carrier weight and service history), and check them with `decide` from `data/kerrick/policy.py`. Are model-written claims harder than demo 3's templates?
5. **Generated versus written.** Run v2 on these questions and on the golden set's seven selection questions, several times each. Which is harder?
6. **Close the hole.** Decide what should happen at 5.95 t, change the handbook, and add a golden question for it. Which version gets it right?

## Questions

For discussion. There are no right answers.

- If a model writes the questions and the answers, and another model is tested on them, what is being measured?
- The writer's answer for 5.95 t wasn't wrong, because the handbook doesn't say. Who should decide, and how would the assistant find out?
- How many generated questions would you check by hand before trusting the rest?
- When should a test set come from real customers, and when is a made-up one better?

## Further reading

- **Perez, E., Ringer, S., Lukošiūtė, K., et al. (2023). "Discovering Language Model Behaviors with Model-Written Evaluations."** Findings of ACL 2023. https://arxiv.org/abs/2212.09251. They had models write 154 test sets, then had people check a sample of them. Read Section 3.3, "Data Quality: Quantitative Analysis".
