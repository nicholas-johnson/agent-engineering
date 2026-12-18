# Playground

Start with [Build your own golden test](build-a-golden-test/). Write down the right answers, grade both assistants, then find a wrong answer that slips past your checks.

All eight exercises stand alone. The first four run offline by default. You don’t need to run the demos first.

From the module folder (`day-03/module-09-evaluation-and-production`):

```bash
uv run python playground/build-a-golden-test/play.py
```

Or without `uv` (set up `.venv` once at the repo root with `python3 -m venv .venv && .venv/bin/pip install -e .`):

```bash
source ../../.venv/bin/activate
python playground/build-a-golden-test/play.py
```

| Folder                                      | What it's about                                                                  | Needs                                       |
| ------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------- |
| [build-a-golden-test](build-a-golden-test/) | Write graders for three new questions and try them on six saved replies          | Nothing; `OPENAI_API_KEY` for fresh replies |
| [how-many-questions](how-many-questions/)   | See how test size affects your chances of picking the better assistant           | Nothing                                     |
| [write-a-check](write-a-check/)             | Write a rule and try it on 276 saved SQL queries                                 | Nothing                                     |
| [trace-explorer](trace-explorer/)           | Find slow or expensive requests in a day’s traces                                | Nothing                                     |
| [prompt-surgery](prompt-surgery/)           | Remove one rule at a time and compare decisions, SQL, tool use and formatting    | `OPENAI_API_KEY`                            |
| [judge-bias](judge-bias/)                   | Grade eight replies four ways and investigate disagreements with Claude’s labels | `OPENAI_API_KEY`                            |
| [messy-questions](messy-questions/)         | See whether the assistant can identify a claim without its number                | `OPENAI_API_KEY`                            |
| [synthetic-questions](synthetic-questions/) | Ask a model to write test questions, then check its answer key in Python         | `OPENAI_API_KEY`                            |

Everything a script writes goes into an `output/` folder next to it.
