# Worked example

What a project folder looks like after every planning step, for the issue finder. It was written with an AI agent following the run sheets in `demo/` in order, with made-up answers for Corbel's side, then read and corrected by hand. Yours will be different: that's the point of the interview.

| File | Step | What it is |
|------|------|------------|
| [`issue-finder/BRIEF.md`](issue-finder/BRIEF.md) | 2. The brief | The problem, who it's for, what success looks like, and the open questions |
| [`issue-finder/RESEARCH.md`](issue-finder/RESEARCH.md) | 3. Research | The data's quirks, the APIs, MCP servers, what we could buy, with sources |
| [`issue-finder/UX.md`](issue-finder/UX.md) | 4. UX | Where each person uses it, three journeys, and the tools as the model sees them |
| [`issue-finder/mockup.html`](issue-finder/mockup.html) | 4. UX | A clickable mock-up of the search and the problem areas. Open it in a browser |
| [`issue-finder/features/`](issue-finder/features/) | 5. Features | Thirteen features, one file each, with acceptance criteria |
| [`issue-finder/TECH.md`](issue-finder/TECH.md) | 6. Technology | Each decision, its options, and why |
| [`issue-finder/PLAN.md`](issue-finder/PLAN.md) | 7. The plan | The features in order, each step with its check |
| [`issue-finder/AGENTS.md`](issue-finder/AGENTS.md) | 7. The plan | Instructions for the coding agent that builds it |

The request and the data it plans for are in [`data/issue-finder/`](../data/issue-finder/). Worked examples for CT and the environment checker are to come.
