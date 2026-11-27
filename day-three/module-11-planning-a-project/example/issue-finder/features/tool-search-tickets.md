# Tool: search_tickets

**Who:** Cursor, ChatGPT or an agent, on behalf of someone asking in their own words.
**Why:** to answer "have we seen this before?" mid-conversation, without opening the page.

## Acceptance criteria

- **Given** an MCP client, **when** it lists the tools, **then** `search_tickets` is there with the description and inputs in `UX.md`.
- **Given** `text` "tap payments time out since the upgrade", **when** the tool is called, **then** it returns CTS-1187 in the top five, each result with its id, title, source, status, fix and similarity.
- **Given** `limit` 25, **when** the tool is called, **then** it returns at most 10.
- **Given** empty `text`, **when** the tool is called, **then** it returns an error that says what was wrong, not a stack trace.
- **Given** Cursor with the server in `.cursor/mcp.json`, **when** I ask "have we had contactless timeouts before?", **then** Cursor calls `search_tickets` and its answer names CTS-1187.
- **Given** any call, **then** nothing in Jira or Zendesk changes.

## Out of scope

- Searching by Jira query language. It searches by meaning.

## Depends on

- `find-similar-tickets.md`

## Open questions

- Who may use the tools? The tickets hold customers' details (Module 8).
