# Triage agent

**Who:** support engineers, who get a head start on each new ticket.
**Why:** the search only helps if someone thinks to use it. The agent does it for every ticket.

## Acceptance criteria

- **Given** #48655 arrives in Zendesk, **when** five minutes have passed, **then** there's a draft in **Drafts** naming CTS-1187, the fix in 8.4.2 and the workaround (poll timeout 500 ms), with links to the tickets it used.
- **Given** #48655's draft, **then** every ticket it names was returned by `search_tickets` or `get_ticket` in that run. It names nothing it didn't look up.
- **Given** #48140 (an invoice query), **when** it arrives, **then** no draft is made.
- **Given** any run, **then** the agent uses only `search_tickets`, `get_ticket` and `list_problem_areas`, and makes at most ten tool calls.
- **Given** any run, **then** nothing is written to Zendesk or Jira, and nothing is sent to a customer. See `agent-drafts.md` for how a draft is posted.
- **Given** any run, **then** what it searched, what came back and what it wrote are logged, so a person can see why it said what it said.
- **Given** the golden set's ten repeat tickets, **when** each arrives three times, **then** at least 8 of 10 get a draft naming the right fix all three times.

## Out of scope

- Replying to customers. Setting a ticket's priority or tags.

## Depends on

- `tool-search-tickets.md`, `tool-get-ticket.md`, `keep-it-current.md`

## Open questions

- How does it hear about a new ticket: a Zendesk webhook, or checking every few minutes?
