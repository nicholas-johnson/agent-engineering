# Module 11 — Planning a Project

> Corbel Test Systems, a made-up company that makes card-testing software, has three projects on its list: an **issue finder** that searches Jira and Zendesk by meaning, a refactor of **CT**, an old card transaction tester, into C#, and an **environment checker** for the files in each release. Each has two parts: the software, and MCP tools to inspect or drive it, perhaps with an agent. With a coding agent, typing the code is the quick part; building the wrong thing is the slow part. So before anything is built, we plan, in a folder of Markdown files that an agent helps write and the business decides. First, **what kind of thing** each project is: only the issue finder needs a model in the software itself. Then a one-page **brief**, written by having the agent interview us. **Research**: the data we have, the search we already have (it puts the bug with the fix 13th of 28), the APIs, and what we could buy. **UX**: who uses it, where, and how, including the model, which reads nothing but the tools' names and descriptions; and a clickable mock-up. **Features**, one file each, with acceptance criteria written as tests waiting to be run. **Technology**: each decision, its options and why. And **the plan**: small steps, the first one end to end, each with a check, and an `AGENTS.md` for the agent that builds it. Module 12 comes back to the projects to make sure what's built is right.

## Learning goals

- Decide what **kind of solution** a request needs: plain code, one model call, **retrieval**, or an **agent**, and whether to **buy** instead of build
- Write a one-page **brief** by having an agent **interview** you, and keep the facts the business's, not the model's
- **Research** before planning: the data you have, the tools you already have, the APIs, and what's for sale, with a **source** and a date for every fact
- Plan the **UX**: where each person uses it, their **journeys**, the empty and wrong answers, and the **model as a user** of your tools
- Break the work into **features**, one Markdown file each, with **acceptance criteria** written as **Given / When / Then**
- Record **technology decisions** with their options and reasons, and know which are **cheap to change**
- Write a **plan** of small steps, starting with a thin slice **end to end**, each with a check, and an `AGENTS.md` for the coding agent

## The core idea

An agent writes code faster than anyone can read it. What it can't do is decide what to build: who it's for, what counts as working, what's out of scope. If nobody decides, the agent decides by guessing, and it guesses fluently.

So planning moves to the front, and it moves into files. Each step of planning writes a short Markdown file in the project's folder. The agent drafts them; you decide what's in them. Each later step, and later the agent that builds the thing, reads them. They are the project's memory, and they're written so that whoever reads them, a person or a model, can check the work against them.

## The data

Everything here is made up. Corbel Test Systems, its customers and its products are invented.

| Path | What it is |
|------|------------|
| `data/issue-finder/REQUEST.md` | The issue finder's request, and a little about Corbel |
| `data/issue-finder/jira.csv` | 11 Jira work items, June to November 2026, as Jira's CSV export gives them, trimmed to the useful columns |
| `data/issue-finder/zendesk.json` | 26 Zendesk tickets from the same months, with their comments. Includes repeat problems in different words, unlinked tickets, signatures and logs |
| `data/ct/REQUEST.md` | CT's request. A stand-in for CT's code is to come |
| `data/environment-checker/REQUEST.md` | The environment checker's request. The checklist and a stand-in release folder are to come |
| `example/issue-finder/` | A worked example: the issue finder's folder after every planning step. See [`example/README.md`](example/README.md) |

The tickets hide four problems that keep coming back: contactless tests failing after upgrading to 8.4, licences rejected after a Windows update, files missing from a release package, and wrong characters in the PDF report. The newest ticket, #48655, is a repeat of the first.

## Running the demos

Most of this module happens in Cursor, from **run sheets**: the setup, what to paste, and what to point out. One step has a Python script. From this folder:

```bash
uv run python demo/03_try_the_search.py
```

| Section | Run sheet or script | Writes |
|---------|---------------------|--------|
| 2. The brief | [`demo/02_the_brief.md`](demo/02_the_brief.md) | `BRIEF.md` |
| 3. Research | [`demo/03_try_the_search.py`](demo/03_try_the_search.py), then [`demo/03_research.md`](demo/03_research.md) | `demo/output/03_try_the_search.json`, then `RESEARCH.md` |
| 4. UX | [`demo/04_ux.md`](demo/04_ux.md) | `UX.md`, `mockup.html` |
| 5. Features | [`demo/05_features.md`](demo/05_features.md) | `features/*.md` |
| 6. Technology | [`demo/06_technology.md`](demo/06_technology.md) | `TECH.md` |
| 7. The plan | [`demo/07_the_plan.md`](demo/07_the_plan.md) | `PLAN.md`, `AGENTS.md` |

The run sheets work for all three projects: each starts by copying a project's folder from `data/`, and every prompt reads the files in it. What Cursor writes is different every time, so this README describes what to look for, and quotes the worked example rather than a live run.

## 1. Three projects

**No demo.** The three requests, as the business wrote them:

- **Issue finder:** "Our Jira and Zendesk both have a search box, and the search on both is horrendous." Find out quickly whether we've had a problem before and what fixed it, and see which problems keep coming back.
- **CT:** internal software for testing card transactions, "written in old code and in desperate need of a refresh": a refactor into C#, put off for years because a developer would have to decode the old code first.
- **Environment checker:** before each release is packaged, the test team checks by hand that every updatable file is present: card applets, ICC documents, test plans.

Each project has a **part two**: expose it as **MCP tools**, so Cursor, ChatGPT or an agent can inspect or drive it, and perhaps add an **agent** that uses them.

### What kind of thing is it?

Before planning how to build something, decide what kind of thing it is. There are four kinds, from cheapest and most predictable to most capable:

| Kind | What it does | Example |
|------|--------------|---------|
| **Plain code** | The same answer every time, from rules you can write down | Is every file on the checklist in the folder? |
| **One model call** | Reads or writes text where rules can't | Summarise a ticket into a card |
| **Retrieval** | Finds the right material by meaning, then answers from it (Modules 5 and 6) | Find tickets about the same problem in other words |
| **An agent** | Decides its own steps, with tools, in a loop (Module 3) | Look at a new ticket, search, read the matches, draft a note |

The three projects land in different places:

| | The software | Part two |
|--|-------------|----------|
| **Issue finder** | Retrieval, and one model call per ticket | MCP tools; an agent that drafts notes |
| **CT** | Plain code: a port to C#. AI helps write it, but the product calls no model | MCP tools to run tests; an agent that compares old and new |
| **Environment checker** | Plain code. An agent can help write it, but the check itself never needs a model | MCP tools; an agent that drafts the chase list |

And for each, the question of **buying**: Zendesk and Atlassian both sell AI features that find similar tickets. That's researched in section 3 and decided in section 6.

## 2. The brief

**Run sheet:** [`demo/02_the_brief.md`](demo/02_the_brief.md)

The brief is one page: the problem, who it's for, what they do today, what success looks like, part two, what's out of scope, and the open questions. The agent writes it, but not from its own ideas. It **interviews** you:

> Read REQUEST.md. Interview me so you can write BRIEF.md. Ask one question at a time and wait for my answer. [...] Don't suggest any technology yet.

The worked example's success section:

```text
- For a new ticket that repeats an old problem, the earlier ticket with the cause
  and fix is in the top five results, for at least 8 of 10 such tickets.
- Finding it takes under a minute, from the ticket number.
- When nothing similar exists, it says so, rather than showing five weak matches.
- A monthly list of problem areas that the engineering lead agrees with.
```

"8 of 10" is a test: it needs ten real repeat tickets and their answers, which is Module 9's golden set. And the open questions each have an owner outside the room, starting with whether ticket text, which holds customers' names and logs, may go to OpenAI at all.

Look for: whether every fact in the brief is something you said. Anything the agent filled in itself is a question for someone, not a fact.

## 3. Research

**Demo:** `demo/03_try_the_search.py`, then **run sheet:** [`demo/03_research.md`](demo/03_research.md)

Three kinds of research: the data you have, the tools you already have, and the world outside. For CT, research is mostly reading the old code.

### Try what you have

The issue finder replaces a search box, so try one. The script searches the sample tickets by their words, ignoring plurals, for the new ticket's subject and for its error message:

```text
New ticket #48655: Contactless tests failing after update

Search: contactless tests failing after update  (28 results)
  #48362    Tap transactions all failing since 8.4
  CTS-1181  Export test results to CSV/Excel
  CTS-1184  Test plans for the 2027 contactless limit rules
  #48031    Activation error LIC-17 after Windows patch
  #48203    Export contactless results to Excel?

Search: "card not detected"  (2 results)
  CTS-1186  Contact reader: 'Card not detected' should suggest cleaning the contacts
  #48291    Card not detected in reader

The fix is in CTS-1187: CL: poll timeout from rig profile ignored after 8.4 profile migration (falls back to 150 ms)
  contactless tests failing after update: 13 of 28
  "card not detected": not found
```

28 of the 36 other tickets share a word with the subject. The first result happens to be a repeat, but the bug with the cause and fix is 13th. The error message finds two tickets about dirty contact readers: the same words, a different problem. Jira's own search is better than this script (it handles word endings and drops common words) but it's the same kind of search: words, not meaning.

### Ask the agent to research

In Cursor, the agent reads the data, searches the web, and writes `RESEARCH.md`, with a link and a date for every fact about a product. The worked example found, among other things:

- **In the data:** Jira's export repeats the `Comment` column, one per comment; links go from Jira to Zendesk only; three of the five contactless tickets aren't linked to their bug at all; and customers call the same problem "tap transactions", "NFC tests", "wave payments" and "no card".
- **The APIs:** Jira's search endpoint is now `/rest/api/3/search/jql` (the old one returns 410), and Zendesk's incremental export doesn't include comments, which come from another endpoint.
- **MCP servers:** Atlassian's Rovo MCP Server is generally available and works with Cursor; Zendesk's, Zendesk Bridge, is in early access, and Cursor isn't in its list of clients.
- **Buy instead of build:** Zendesk Copilot finds similar tickets "even when it's described in different words", for £40 an agent a month. Neither it nor Atlassian's AI joins Jira to Zendesk.

All checked on 27 November 2026. Look for: open two of its links and check each says what `RESEARCH.md` says it does.

## 4. UX

**Run sheet:** [`demo/04_ux.md`](demo/04_ux.md)

**UX** (user experience) is who uses it, where, and how. Where it lives is the first decision and changes the technology: a Zendesk sidebar needs a Zendesk app and an admin's permission; a web page doesn't.

The agent writes the **journeys** step by step, including the two that are easy to forget: when it finds nothing, and when it's wrong. A search that always shows five results looks equally confident when it has nothing to show. The worked example shows one weak result, labelled as weak, and a **Not the same** button that saves mistakes so they can become tests.

Part two has a user too: **the model**. When it decides which tool to call, it reads each tool's name, description and inputs, and nothing else (Module 3). So those are written for it:

| Tool | Description |
|------|-------------|
| `search_tickets` | Find Corbel support tickets and Jira work items about the same problem as some text, by meaning, not by words. Use it to answer "have we seen this before?" |
| `get_ticket` | Read one ticket or work item in full: its description, comments, status, versions and links |
| `list_problem_areas` | List the problems that keep coming back, with how many tickets each caused, by month |

Then a **mock-up**: one HTML file, no frameworks, with real data from the folder. The worked example's is [`example/issue-finder/mockup.html`](example/issue-finder/mockup.html). It's for showing to someone who'll use it, before anything is built.

## 5. Features

**Run sheet:** [`demo/05_features.md`](demo/05_features.md)

The agent breaks the work into **features**, one Markdown file each in `features/`. Part two's tools and agent get files too. Each has the same shape:

```markdown
# Find similar tickets

**Who:** a support engineer with a new ticket, or an engineer with a bug.
**Why:** to see whether Corbel has had this problem before, and what fixed it.

## Acceptance criteria

- **Given** #48655 ("Contactless tests failing after update"), **when** I search with
  its number, **then** CTS-1187 is in the top five, and so are at least two of
  #48362, #48375, #48433 and #48470.
- **Given** #48405 (the licence dongle), **when** I search, **then** CTS-1193 is
  ranked above CTS-1164. They share words, but they're different problems.
...

## Out of scope
## Depends on
## Open questions
```

**Acceptance criteria** say what must be true for the feature to be done. Written as **Given / When / Then**, with real examples from the data, each one is a test waiting to be written: someone, or something, can check it and say pass or fail without asking anyone. "The search should be accurate" can't be checked; "CTS-1187 is in the top five" can.

One file per feature means a coding agent can work on one feature with that file and the brief, without the whole plan in its context. The worked example has thirteen: eight for the software (import, clean, ticket cards, find similar, problem areas, the page, Not the same, keep it current) and five for part two (three tools, the triage agent, and the drafts a person approves).

Look for: criteria that can't be checked, and the list of things in the brief that no feature covers.

## 6. Technology

**Run sheet:** [`demo/06_technology.md`](demo/06_technology.md)

`TECH.md` lists the decisions: build or buy, the language, how it reads the data, how it searches, which model, the MCP server, the agent and the page. For each, two or three options, what was chosen, and why. The agent is told to prefer what the team already uses and the simplest thing that meets the acceptance criteria, and to **ask** before choosing anything that depends on the team, the data or the budget.

The worked example's first decision is to build, but to **measure Zendesk Copilot first**: if it passes 8 of the golden set's 10 on Zendesk alone, half the problem is solved for £2,400 a year. It chooses Python, its own embeddings in ChromaDB (Module 6), ticket cards written by gpt-6-luna, one MCP server over stdio for Cursor and then HTTP for ChatGPT, and an agent built with OpenAI's Agents SDK on the same MCP tools.

It ends by sorting the decisions into **cheap to change later** (the web framework, the agent's model) and **expensive** (where ticket text goes, the embedding model, anything that writes to Zendesk), and with a monthly cost, with its working: about $3.50 of model calls, against £200 a month for Copilot. The cost of the models isn't what decides it; the time to build it is.

Look for: where the agent didn't ask, check what it assumed. And check the working behind every number.

## 7. The plan

**Run sheet:** [`demo/07_the_plan.md`](demo/07_the_plan.md)

`PLAN.md` puts the features in order as small steps, a day or less each, and says for each step what will exist at the end and **how we'll check it**: which acceptance criteria will pass.

Step 1 is the thinnest version that works **end to end**, both parts: read the exports, embed the raw tickets, a bare page that searches by ticket number, and one MCP tool called from Cursor. Everything after makes one part better and is measured. In the worked example, step 2 is the golden set, so every later step has a number to beat.

`AGENTS.md` is for the coding agent that builds it. Cursor reads it in every chat. It's short because it points at the other files rather than repeating them: which to read before each step, the commands, the rules ("Don't change an acceptance criterion to make it pass"), and what **done** means: the step's criteria pass, the earlier ones still do, and the golden-set score is no lower.

Then the building starts, one step per new chat, in Plan mode: "Plan step 1 of PLAN.md." That's the work between this module and the next.

## Summary

| Step | Writes | The question it answers |
|------|--------|-------------------------|
| 1. Three projects | | What kind of thing is it? Does it need a model at all? |
| 2. The brief | `BRIEF.md` | Who is it for, and how will we know it works? |
| 3. Research | `RESEARCH.md` | What do we have, what exists, and what could we buy? |
| 4. UX | `UX.md`, `mockup.html` | Where is it used, and how, by people and by the model? |
| 5. Features | `features/*.md` | What exactly must be true for each part to be done? |
| 6. Technology | `TECH.md` | What will we build it with, and why? |
| 7. The plan | `PLAN.md`, `AGENTS.md` | In what order, and how will we check each step? |

## Playground

The [playground](playground/) has more to try with a plan: measure how much a tool's description matters to the model (with good descriptions it picked the right tool for 12 of 12 questions; with one-word ones, 5), have a second model red-team the plan and write a pre-mortem, turn one feature's criteria into failing tests before the code exists, plan the same request with two planners, compare the agent's estimates with yours, and plan something of your own.

## Further reading and extensions

[`further-reading/README.md`](further-reading/README.md): papers on asking clarifying questions and planning before code, books on story mapping, usability and specification by example, where Given / When / Then and decision records came from, and extensions from a linter for the planning folder to building the issue finder to step 4.

## Slides

```bash
pnpm slides:11
```
