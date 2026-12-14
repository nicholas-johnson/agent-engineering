# Synthetic questions

Writing a large test set by hand takes time. Could a model do it for you?

Ask a model to write 20 questions about choosing a breaker and tool steel, each with an answer. Python checks the answer key against the handbook’s rules. The assistant then tries the questions that pass.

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

**Your task:** take the first three questions in `output/questions.json`. Cover the answers and work them out from the [handbook](../../data/kerrick/handbook.md). Now compare your answers with the writer’s and the checker’s. Do `carrier_weight_t` and `material` match the actual question? If not, could the checker still pass it?

<details>
<summary>Compare with one batch of generated questions</summary>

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

- **One question fell between two ranges.** The KR 700 stops at 5.9 t and the KR 1200 starts at 6.0 t. The writer recommended a KR 700 for a 5.95 t excavator, even though neither range covers it.
- **Two "beyond the handbook" results are the checker's fault.** "Layered limestone" and "hard granite" are in the handbook, in other words. The code that checks the answers is as brittle as demo 3's checks, so the checker needs testing too.
- **It wrote edge cases on purpose.** 2.4 t and 2.5 t sit either side of the KR 300 and KR 700 boundary, because the prompt asked for hard cases. But most questions follow one pattern, as in [messy-questions](../messy-questions/).
- **The grader passed 15 of 16 replies.** The remaining reply described the correct tool for asphalt, a 160 mm moil point, without giving the part number `T160-M`. Would you have passed it?

</details>

## Try this

1. **Check a boundary.** Compare the results of `right_answer` for limestone at 5.9, 5.95 and 6.0 tonnes. What does `None` mean here?
2. **A bigger writer.** Set `WRITER = "gpt-6.1-terra"`. Are its answer keys better, its questions harder, or both?
3. **Fix the checker.** Make `right_answer` handle "layered limestone" and "hard granite". How many words for materials does it take before every question is covered?
4. **Claims, not selection.** Ask for warranty claim scenarios instead (a breaker's age, hours, carrier weight and service history), and check them with `decide` from `data/kerrick/policy.py`. Are model-written claims harder than demo 3's templates?
5. **Generated versus written.** Run v2 on these questions and on the golden set's seven selection questions, several times each. Which is harder?
6. **Close the hole.** Decide what should happen at 5.95 t, change the handbook, and add a golden question for it. Which version gets it right?

## Questions

For discussion. There are no right answers.

- If a model writes the questions and the answers, and another model is tested on them, what is being measured?
- If no listed breaker fits a 5.95 t excavator, what should the assistant tell the customer?
- How many generated questions would you check by hand before trusting the rest?
- When should a test set come from real customers, and when is a made-up one better?

## Further reading

- **Perez, E., Ringer, S., Lukošiūtė, K., et al. (2023). "Discovering Language Model Behaviors with Model-Written Evaluations."** Findings of ACL 2023. https://arxiv.org/abs/2212.09251. They had models write 154 test sets, then had people check a sample of them. Read Section 3.3, "Data Quality: Quantitative Analysis".
