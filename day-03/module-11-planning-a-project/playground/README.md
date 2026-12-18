# Playground

Things to try with a plan between exercises. You'll measure how much a tool's description matters to the model that reads it, have a sceptical second model tear a plan apart, turn acceptance criteria into tests before there's any code, plan the same request with two planners, see what an agent's estimate is worth, and plan something of your own. One folder has a script; the rest are exercises in Cursor or ChatGPT, with the steps and prompts in their README. None of them are required, and there are no right answers.

Each folder builds what it needs from `data/` or `example/`, so you don't have to have done the demos first.

To run the script, from the module folder (`day-03/module-11-planning-a-project`):

```bash
uv run python playground/tool-descriptions/play.py
```

Or without `uv` (set up `.venv` once at the repo root with `python3 -m venv .venv && .venv/bin/pip install -e .`):

```bash
source ../../.venv/bin/activate
python playground/tool-descriptions/play.py
```

| Folder                                  | What it's about                                                                                               | Needs                             |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| [tool-descriptions](tool-descriptions/) | The issue finder's tools described well and described lazily: which does the model pick for twelve questions? | `OPENAI_API_KEY`                  |
| [red-team-the-plan](red-team-the-plan/) | A second model as the sceptic: risky assumptions, gaps, and a pre-mortem                                      | ChatGPT or Cursor                 |
| [criteria-to-tests](criteria-to-tests/) | One feature's acceptance criteria as failing tests, before the code exists                                    | Cursor                            |
| [two-planners](two-planners/)           | The same request planned by two models: where do they differ, and why?                                        | Cursor and ChatGPT, or two models |
| [estimate-it](estimate-it/)             | The agent's estimates for a plan beside yours, and the assumptions behind them                                | Cursor or ChatGPT                 |
| [plan-your-own](plan-your-own/)         | A small request from your own work, through all seven steps                                                   | Cursor                            |

Everything the script writes goes into an `output/` folder next to it.
