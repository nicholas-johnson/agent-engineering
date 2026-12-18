# Run sheet: technology

The live demo for section 6. Cursor lists the technology decisions, gives the options for each, and records what was chosen and why in `TECH.md`.

Carry on in the same folder. Start a new chat and choose **Agent** mode.

## 1. The decisions

Paste:

> Read everything in this folder. Write TECH.md. List the decisions we need to make: the language, where it runs, how it reads our data, how it searches or decides, which model (if any), the MCP server, the agent, and the front end. For each one, give two or three options in a line each, then what you'd choose and why in a few lines. Prefer what the team already uses (OpenAI and Cursor) and the simplest thing that meets the acceptance criteria in features/. Before you choose anything that depends on our team, our data or our budget, ask me. At the end, say which decisions would be cheap to change later and which wouldn't, and what it will cost to run each month, with your working.

Answer its questions as the business. For the issue finder, the answers that match the worked example: the team writes Python and C#; it runs on one internal server to start with; ticket text may go to OpenAI under the company's API agreement, but not to anyone else.

```bash
git add TECH.md && git commit -qm "Technology"
```

Point out:

- Each decision has its options and a reason. In six months, the reason is the part that matters: it says when the decision should change.
- It asked before choosing anything that depends on you. Where it didn't, check what it assumed.
- "Cheap to change later" decisions can be made quickly. Spend the time on the others: where the data goes, and anything customers will see.
- Build vs buy comes back here with real prices from `RESEARCH.md`. A product that does 80% of the job today is a real option.
- Look at the monthly cost's working. Ask where each number came from.
