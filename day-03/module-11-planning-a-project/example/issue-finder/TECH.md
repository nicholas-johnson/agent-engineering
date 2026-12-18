# Technology: the issue finder

Each decision: the options, what we chose, and why. Answers from the business: the team writes Python and C#; it runs on one internal server to start with; ticket text may go to OpenAI under the company's API agreement (to be confirmed by the data protection lead), but to no one else.

## 1. Build or buy

- **Buy Zendesk Copilot**: similar tickets by meaning, today. £2,400 a year for five agents. Zendesk tickets only; no Jira, no problem areas across both.
- **Use Atlassian's AI in Jira**: included in our plan. Jira only.
- **Build**: joins both, keeps all history, gives us problem areas and our own tools.

**Chosen: build, but measure Copilot first.** The value the brief asks for is in joining Jira to Zendesk, and neither product does that. But if Copilot's similar tickets pass 8 of our 10 golden-set tickets on Zendesk alone, half the problem is solved for £2,400 a year, and we should know that before spending weeks.

## 2. Language

- Python, C#.

**Chosen: Python.** The team knows both. The embedding, vector store and MCP libraries we need are Python-first, and the course's examples are in it. The issue finder is small and separate from the product, so it doesn't need to match the product's language.

## 3. Reading the tickets

- The CSV and JSON exports, by hand.
- The APIs: Jira's `/rest/api/3/search/jql` and Zendesk's incremental export, every hour.
- The vendors' MCP servers.

**Chosen: the exports for steps 1 to 7, then the APIs.** Exports let us build and measure without asking anyone for API access. The APIs read only what changed, through read-only accounts, with OAuth for Zendesk, since its API tokens are deprecated. The MCP servers are for models, not for bulk reading.

## 4. Search

- Words, as now: already fails (see `RESEARCH.md`).
- **OpenAI file search**: hosted, $2.50 per 1,000 searches plus storage. It returns results, not the vectors behind them.
- **Our own embeddings**: `text-embedding-3-small` ($0.02 a million tokens) of each ticket's card, kept in **ChromaDB** on the server's disk.

**Chosen: our own embeddings in ChromaDB.** Problem areas group tickets by their vectors, which file search doesn't give us, and the threshold for "nothing similar" needs scores we understand.

## 5. Ticket cards

- No cards: embed the cleaned thread.
- A card per ticket, written by **gpt-6-luna** (symptom, cause, fix, versions, component).
- The same, by **gpt-6.1-terra**, ten times the price.

**Chosen: gpt-6-luna, if it passes the golden set.** Writing a card is reading and summarising. In Module 9, Luna got lookups right and arithmetic wrong, and cards need no arithmetic. If the cards make search worse on the golden set, try Terra before dropping cards.

## 6. Problem areas

- Count tags: what the support lead does now, and tags are used inconsistently.
- **Group the cards' embeddings**, then have the model name each group in plain words.

**Chosen: group the embeddings.** Once a month, in a batch. The groups are checked against the problems in `features/problem-areas.md`.

## 7. The MCP server

- **The Python MCP SDK**, over stdio, for Cursor on each person's machine.
- The same server over **Streamable HTTP** on the internal server, for ChatGPT and the agent.

**Chosen: stdio first, then HTTP.** One server, two transports. ChatGPT and OpenAI's Responses API can't start a local stdio server: they need a URL they can reach, or OpenAI's Secure MCP Tunnel.

## 8. The agent

- The **OpenAI Responses API** with our search as plain functions.
- The **OpenAI Agents SDK**, using our MCP server's tools.

**Chosen: the Agents SDK with our MCP server**, on **gpt-6.1-terra**. Then the agent uses exactly the tools Cursor uses, so testing the tools tests the agent's hands. It hears about new tickets by checking Zendesk's incremental export every five minutes; a webhook would need the internal server to accept calls from Zendesk.

## 9. The page

- A Zendesk sidebar app: waits on the Zendesk admin question.
- **A small Python web app** (FastAPI) serving one page of plain HTML and JavaScript, like `mockup.html`.

**Chosen: the small web app**, on the same server, no login, internal network only, if IT security agrees (see `features/search-page.md`).

## Cheap to change later, and not

**Cheap:** the web framework, the page, the agent's model, the card model, stdio or HTTP, how often it checks for new tickets.

**Expensive:** where ticket text goes (OpenAI, under which agreement), the embedding model (changing it means embedding everything again: cheap in money, but every stored vector and threshold changes), and anything that writes to Zendesk.

## What it will cost each month

Assumed, to be replaced with real counts: 17,000 tickets of history (15,000 Zendesk, 2,000 Jira), 300 new and 600 changed tickets a month. Model prices from Module 4's price list, checked on 10 November 2026: gpt-6-luna $0.10 in and $0.50 out a million tokens; gpt-6.1-terra $1 and $5. text-embedding-3-small is $0.02 a million tokens, checked on 27 November 2026.

| Item | Working | Cost |
|------|---------|------|
| Cards for all history, once | 17,000 × (1,000 tokens in × $0.10/M + 150 out × $0.50/M) | **$2.98 once** |
| Embeddings for all history, once | 17,000 × 150 tokens × $0.02/M | $0.05 once |
| Cards each month | 900 × $0.000175 | $0.16 |
| Searches | 150 tokens each; even 10,000 searches is 1.5M tokens | $0.03 |
| Problem areas | 30 groups × (3,000 in, 50 out) on Luna | $0.01 |
| The agent | 300 tickets × (8,000 tokens in × $1/M + 600 out × $5/M) | **$3.30** |
| **Each month** | | **about $3.50**, plus the server |

For comparison, Zendesk Copilot for five agents is £200 a month. The model costs are not what decides this; the time to build it is.
