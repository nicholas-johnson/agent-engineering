# Issue finder

Finds Corbel's Jira work items and Zendesk tickets about the same problem as a new ticket, by meaning, and groups tickets into problem areas. Part two exposes it as MCP tools, and an agent drafts notes on new tickets for a person to approve.

## Read first

- `BRIEF.md`: what it's for, and what's out of scope.
- `PLAN.md`: the steps. Work on one step at a time, the first one not marked done.
- `features/`: the files the step names. Their acceptance criteria are the definition of the step.
- `TECH.md` before choosing any library or service. Don't add one it doesn't mention without asking.
- `UX.md` before changing the page or a tool's name, description or inputs.

## Commands

- Set up: `uv sync`
- Run the page: TODO
- Run the MCP server: TODO
- Tests: `uv run pytest`
- Golden set: TODO (step 2)

## Rules

- Python, run with `uv`.
- Nothing writes to Jira or Zendesk, except **Post** in `agent-drafts.md`, and only as an internal note.
- Never send real ticket text to any service before `BRIEF.md`'s open question about OpenAI is answered. Use the sample exports, `jira.csv` and `zendesk.json`.
- Read API keys from `.env`. Never print or commit one.
- Don't change an acceptance criterion to make it pass. If one is wrong, stop and say why.

## Done means

1. The step's acceptance criteria pass, each with a test.
2. Every earlier step's tests still pass, and the golden-set score is no lower.
3. `PLAN.md` marks the step done, with the golden-set score.
