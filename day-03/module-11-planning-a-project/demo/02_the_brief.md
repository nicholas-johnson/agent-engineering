# Run sheet: the brief

The live demo for section 2. Cursor interviews you about the request, one question at a time, and writes `BRIEF.md`. Every later step reads it.

You need Cursor. Any plan works for the planning steps. Checked against Cursor's documentation on 27 November 2026. By 2 December, Cursor had been renamed **Grok Build** and its documentation had moved to docs.grok.com/build; its settings still live in `.cursor/`, and the Agent and Plan modes these run sheets use are still there. Check the shortcuts against the app you have before the session.

## Set up

Each project starts as a folder with its request in it. Copy the one you picked somewhere outside the course repository and put it in git, so you can see what each step changes. From the module folder:

```bash
cp -R data/issue-finder ~/issue-finder && cd ~/issue-finder && git init -q && git add . && git commit -qm "The request"
```

For the other projects, copy `data/ct` or `data/environment-checker` instead.

Open the folder in Cursor and open the agent panel with Cmd+I (Ctrl+I on Windows). Choose **Agent** mode: it's the mode that writes files.

Use any capable model: the run sheets don't depend on one. OpenAI's models were still in Cursor on 27 November 2026, but OpenAI called that access temporary after SpaceX bought Cursor, so Cursor's own Composer models, or another company's, may be what you have.

## 1. The interview

Paste:

> Read REQUEST.md. Interview me so you can write BRIEF.md. Ask one question at a time and wait for my answer. Cover who will use it, what they do today, what a good result looks like and how we'd measure it, what's out of scope, and part two, the MCP tools and the agent. Don't suggest any technology yet. When you have enough, write BRIEF.md with these headings: The problem, Who it's for, What they do today, What success looks like, Part two: tools and agent, Out of scope, Open questions. Keep it to one page.

Answer as the business. If you're playing Corbel for the issue finder, these answers match the worked example:

- **Who:** five support engineers on Zendesk, eight engineers on Jira, and the support lead, who reports problem areas each month.
- **Today:** search Zendesk, then Jira, then ask in the team chat whether anyone has seen it. Priya remembers most things; when she's away, a repeat problem can take a morning to recognise.
- **Success:** for a new ticket that repeats an old problem, the earlier ticket with the fix is in the top five, for at least 8 of 10 such tickets. And a monthly list of problem areas that the engineering lead agrees with.
- **Part two:** tools that only read, to start with. The agent drafts an internal note on each new ticket, and a person approves it before it's posted. It never writes to a customer.
- **Out of scope:** replying to customers, changing tickets, and other sources such as email and Confluence.
- **Don't know:** whether ticket text can go to OpenAI, since it has customers' names and logs in it.

## 2. Read it, then commit it

Read `BRIEF.md`. Change anything that isn't what you said. Then:

```bash
git add BRIEF.md && git commit -qm "Brief"
```

Point out:

- It asked; you answered. The facts in the brief come from the business, not the model. Where it filled a gap itself, that's a question to take back to someone, not a fact.
- **What success looks like** is a test you can run later: "8 of 10" needs ten real repeat tickets and their answers, which is Module 9's golden set.
- **Open questions** is the most useful section. Each one has an owner outside the room.
- One page. A brief that needs scrolling won't be read, by people or by the agents in the steps that follow.
