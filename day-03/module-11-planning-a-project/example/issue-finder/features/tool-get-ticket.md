# Tool: get_ticket

**Who:** a model that has found a ticket and needs the whole of it.
**Why:** search results are short; to explain a fix, the model has to read the ticket.

## Acceptance criteria

- **Given** `id` "CTS-1187", **when** the tool is called, **then** it returns the description, both comments, the status, the affected and fix versions, and the links to #48362 and #48375.
- **Given** `id` "48375" or "#48375", **when** the tool is called, **then** both return the same ticket, its log lines apart from its text.
- **Given** `id` "48031", **when** the tool is called, **then** the text has no confidentiality notice.
- **Given** an id that doesn't exist, **when** the tool is called, **then** it says no ticket has that id.
- **Given** any call, **then** nothing in Jira or Zendesk changes.

## Out of scope

- Attachments.

## Depends on

- `clean-tickets.md`

## Open questions

- None yet.
