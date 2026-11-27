# Run sheet: features

The live demo for section 5. Cursor breaks the work into features, one Markdown file each in `features/`, each with acceptance criteria you can test.

Carry on in the same folder. Start a new chat and choose **Agent** mode.

## 1. One file per feature

Paste:

> Read BRIEF.md, RESEARCH.md and UX.md. Break the work into features, one Markdown file each in features/, named for what it does, like features/find-similar-tickets.md. Include part two: each MCP tool, and the agent, gets a file of its own. Each file has a title, then Who and Why in a line each, then Acceptance criteria written as Given / When / Then using real examples from the data in this folder, then Out of scope, Depends on (other feature files), and Open questions. Each feature should be small enough to build and check in a day. When you're done, list the files, and anything in BRIEF.md that no feature covers.

## 2. Read them

Open two or three files. For each acceptance criterion, ask: could someone check this and say pass or fail, without asking anyone? Ask for any that can't be checked to be rewritten.

```bash
git add features && git commit -qm "Features"
```

Point out:

- **Given / When / Then** with real data ("Given ticket #48655, when I search, then CTS-1187 is in the top five") is a test waiting to be written. Module 12 turns them into tests.
- One file each means a coding agent can work on one feature with just that file and the brief, not the whole plan.
- The tools and the agent are features too, with criteria of their own: what the tool returns, and what the agent may and may not do.
- The list of things no feature covers. Either a feature is missing, or the brief promised too much.
