# Run sheet: research

The live demo for section 3. First, try what the business already has. Then Cursor looks at the data, searches the web, and writes `RESEARCH.md`, with a source for every fact.

Carry on in the same folder, with `BRIEF.md` committed.

## 1. Try what we have

For the issue finder, the business already has a search box: two of them. From the module folder:

```bash
uv run python demo/03_try_the_search.py
```

It searches the tickets in `data/issue-finder/` by their words, the way a search box does, for the new ticket's subject and for its error message. The bug with the fix comes 13th of 28 for the first, and isn't found at all by the second.

## 2. Research

In Cursor, start a new chat (Cmd+N, Ctrl+N on Windows) and choose **Agent** mode. Paste:

> Read REQUEST.md and BRIEF.md, and look at the data files in this folder. Then search the web for what we need to know before we plan: the APIs we'd use to read this data, any official MCP servers for those systems, and products we could buy instead of building this. Write RESEARCH.md with these headings: What we have (the data, its fields and its quirks), The APIs, MCP servers, Buy instead of build (with prices), Risks, and Sources. Give a link for every fact about a product, and the date you checked it. Say which facts you couldn't check.

When it's done, open two of its links and check that each says what `RESEARCH.md` says it does.

```bash
git add RESEARCH.md && git commit -qm "Research"
```

Point out:

- **What we have** is research too. In the issue finder's data it should notice that Jira's export repeats the `Comment` column, that links go from Jira to Zendesk only, that three of the five contactless tickets aren't linked to the bug at all, and that signatures and logs fill the ticket bodies.
- Every fact about a product has a link and a date. Prices and features change monthly; a fact without a date can't be trusted next quarter.
- Two links checked by hand. Agents summarise pages confidently, and sometimes wrongly.
- **Buy instead of build** is in the research, before anyone is attached to building it.
