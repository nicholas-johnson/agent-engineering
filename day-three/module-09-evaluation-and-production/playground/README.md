# Playground

How many questions do you need to compare two assistants? What happens when a colleague leaves out the claim number? Can you trust a model to write its own answer key?

Pick any of these seven optional exercises. Each has a short script and a few changes to try. You can start anywhere without running the demos first.

From the module folder (`day-three/module-09-evaluation-and-production`):

```bash
uv run python playground/how-many-questions/play.py
```

Or without `uv` (set up `.venv` once at the repo root with `python3 -m venv .venv && .venv/bin/pip install -e .`):

```bash
source ../../.venv/bin/activate
python playground/how-many-questions/play.py
```

| Folder | What it's about | Needs |
|--------|-----------------|-------|
| [how-many-questions](how-many-questions/) | See how test size affects your chances of picking the better assistant | Nothing |
| [write-a-check](write-a-check/) | Write a rule and try it on 276 saved SQL queries | `OPENAI_API_KEY` at startup only |
| [trace-explorer](trace-explorer/) | Find slow or expensive requests in a day’s traces | Nothing |
| [prompt-surgery](prompt-surgery/) | Remove one prompt rule at a time and compare claim decisions | `OPENAI_API_KEY` |
| [judge-bias](judge-bias/) | Grade the same 60 replies four ways and look for disagreements | `OPENAI_API_KEY` |
| [messy-questions](messy-questions/) | See whether the assistant can identify a claim without its number | `OPENAI_API_KEY` |
| [synthetic-questions](synthetic-questions/) | Ask a model to write test questions, then check its answer key in Python | `OPENAI_API_KEY` |

Everything a script writes goes into an `output/` folder next to it.
