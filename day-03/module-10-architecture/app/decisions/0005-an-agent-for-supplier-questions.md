# 5. An agent for supplier questions

**Status:** accepted

## Context

Three messages are questions from suppliers, not invoices:

- Millbrook says MFM-4398 was short-paid by £56.80.
- Hale Dairy says its butter price goes up in 12 days.
- Kestrel asks when KP-20931 will be paid.

Each needs a different set of lookups: a delivery note, the contract's notice period, a payment run. Next week's questions will need others.

We could write a **workflow**: fixed steps in code (find the supplier, get their invoices, get their contract), then one model call to write the reply. Or an **agent**: give a model the same lookups as tools, and let it decide which to call, in what order, until it can answer.

## Decision

An agent, in its own service:

- **Read-only tools over MCP**: `find_supplier`, `get_contract` and `get_order` on purchasing, and `find_invoices` on invoices. None returns bank details, and none can change anything.
- It **drafts**. A person reads the draft and sends it. Nothing the agent writes pays anyone or goes to a supplier on its own.
- The draft is **streamed** to the page: each lookup as the agent makes it, then the reply as it is written.

## Consequences

- It answered all three questions from the records, including ones we didn't write steps for: it found the 36 sacks on GRN-5180, the 30-day notice clause, and the 11 December payment run.
- It costs more than reading an email. On our runs: 4 to 7 tool calls, about 5,100 to 5,900 tokens and 7 seconds a draft, against about 1,300 tokens to read an email.
- It varies from run to run. It once looked up an invoice number as an order, looked up orders that had nothing to do with the question, and told Hale about an unrelated query. A person reading every draft catches this. Fixed steps wouldn't do any of it.
- If supplier questions turn out to be the same few kinds every week, a workflow would be cheaper and the same every time. We will count the kinds of question for a month and look again.
- The agent's service holds an API key and makes the slowest calls in the system, so it gets its own timeouts and can be switched off without touching anything else.
