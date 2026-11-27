# Keep it current

**Who:** everyone who searches.
**Why:** a ticket raised this morning is the one most likely to be asked about this afternoon.

## Acceptance criteria

- **Given** a new Zendesk ticket, **when** an hour has passed, **then** it can be found by search.
- **Given** a ticket that has changed, such as a new comment with the fix, **when** an hour has passed, **then** search shows the new status and fix, and its card has been made again.
- **Given** Jira or Zendesk is down, **when** the update runs, **then** search keeps working on what it has, and the page says when it was last updated.
- **Given** an update, **then** it reads only what changed since the last one, not every ticket.

## Out of scope

- Updating within seconds. An hour is enough for the brief.

## Depends on

- `import-tickets.md`, `ticket-cards.md`

## Open questions

- Which API accounts can we use, and with what permissions? Read-only, if we can get them.
