# Run sheet: research

The live demo for section 3. First, Cursor tries what the business already has. Then it looks at the data, searches the web, and writes `RESEARCH.md`, with a source for every fact.

Carry on in the same folder, with `BRIEF.md` committed.

## 1. Try what we have

For the issue finder, the business already has a search box: two of them. Before planning a better one, have the agent build the one they have, on the sample data, so you have a baseline.

In Cursor, start a new chat (Cmd+N, Ctrl+N on Windows) and choose **Agent** mode. Paste:

> Ticket #48655 in zendesk.json is new. Search jira.csv and zendesk.json for it the way a search box does, by matching words, ignoring plurals: once with its subject, and once with its error message, "card not detected". Leave out #48655 itself. Write a short throwaway script for it in a scratch folder, run it, and show me how many tickets matched and the top five for each.

Then, as support would know from memory, ask:

> The bug with the cause and fix is CTS-1187. Where does it come in each search?

Delete the script afterwards: only the answer matters. The worked example's run put CTS-1187 13th of the 28 tickets that matched the subject, and the error message found only two tickets, both about dirty contact readers. Yours may differ a little, depending on how the agent matches words.

Point out:

- A baseline in a few minutes. An agent makes throwaway code cheap enough to measure the thing you're replacing.
- This is the reason for the project, in numbers. Jira's real search is better than this (it handles word endings and drops common words), but it's the same kind of search: words, not meaning.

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
