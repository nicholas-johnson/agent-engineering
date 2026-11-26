# Playground

Things to play with between exercises: the parts of an eval that the demos took for granted. You'll find out how many questions a test needs, write static analysis rules of your own, read a day of traces for time and money, take the assistant's prompt apart one rule at a time, try to fool the judge, rewrite the golden questions the way a busy colleague would ask them, and have a model write new test questions and check its answers. Each folder has a short script to run and a list of ideas to take it further. None of them are required, and there are no right answers.

Every script tests the same assistant as the demos: Kerrick Rock Tools' support desk assistant, in `data/kerrick/`. Each one builds what it needs from `data/` or from a file in its own folder, so you don't have to run the demos first.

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
| [how-many-questions](how-many-questions/) | How big a test set must be before it can tell two assistants apart | Nothing |
| [write-a-check](write-a-check/) | Static analysis rules of your own, over 276 real SQL queries the assistant wrote | Nothing |
| [trace-explorer](trace-explorer/) | A day of real traces: where the time and the money go, and what to alert on | Nothing |
| [prompt-surgery](prompt-surgery/) | Take v1's prompt apart one rule at a time, and see which rules the assistant needs | `OPENAI_API_KEY` |
| [judge-bias](judge-bias/) | The same 60 replies judged four ways: with and without a reference, made to sound sure, and by a cheap model | `OPENAI_API_KEY` |
| [messy-questions](messy-questions/) | The golden claims rewritten the way a busy colleague would ask, with no claim number | `OPENAI_API_KEY` |
| [synthetic-questions](synthetic-questions/) | A model writes new test questions with its own answers, and code checks them | `OPENAI_API_KEY` |

Everything a script writes goes into an `output/` folder next to it.
