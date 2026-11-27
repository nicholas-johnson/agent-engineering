# Estimate it

Every plan gets asked "how long?". Here you'll ask the agent to estimate each step of a plan, with its assumptions and a range, make your own estimate without looking, and compare. You'll be finding out what an agent's estimate is worth, and what it's for.

**Use:** Cursor, **Ask** mode, or ChatGPT. **Needs:** a `PLAN.md`: yours, or `example/issue-finder/PLAN.md`.

## Steps

1. Before asking anything, write your own estimate for each step of the plan: a range in hours or days, for someone on your team with an AI coding tool.
2. Open the folder in Cursor's Ask mode, and paste:

   > Read PLAN.md, TECH.md and features/. For each step of PLAN.md, estimate how long it would take a developer using an AI coding agent: a low, likely and high figure in hours. For each, list the assumptions behind it and the one thing most likely to make it take longer. Then total the likely figures, and say which step you're least sure about.

3. Put its estimates beside yours. Talk through the three biggest differences.

## What it shows

An agent's estimate isn't a measurement: it has never seen your team, your network or your Zendesk admin. But its **assumptions** are useful. They show what has to be true for the plan to work ("read-only API accounts are available on day one"), and some of them won't be. The step it's least sure about is usually one that waits on an open question in the brief.

Things to notice: whether it estimates the planning questions (permissions, data protection, reviews) at all, or only the code.

## Try this

1. Ask it for the critical path: which steps can't start until another finishes, and which can run at the same time?
2. Ask it to estimate without an AI coding agent, too. Where does it think the agent saves the most time, and the least?
3. Turn its "most likely to take longer" points into open questions in `BRIEF.md`, each with an owner.
4. Ask a second model for the same estimates. How far apart are they?
5. After you've built step 1, compare the real time with both estimates. Re-estimate the rest.

## Questions

For discussion. There are no right answers.

- If an agent writes most of the code, what does the remaining time go on?
- Would you show the agent's estimate to a manager? With what warning?
- Which is more useful to a plan: a number, or the list of assumptions behind it?
- When building gets ten times faster, do estimates get more accurate, or less?
