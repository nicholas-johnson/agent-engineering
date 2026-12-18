# Import tickets

**Who:** everything else in the issue finder.
**Why:** to have Jira's and Zendesk's tickets in one list, in one shape, with their links.

## Acceptance criteria

- **Given** `jira.csv` and `zendesk.json`, **when** they're imported, **then** there are 37 tickets: 11 from Jira and 26 from Zendesk.
- **Given** CTS-1150, which has two `Comment` columns, **when** it's imported, **then** it has both comments, in date order.
- **Given** CTS-1187, whose Zendesk Ticket IDs are "48362, 48375", **when** it's imported, **then** CTS-1187 links to #48362 and #48375, and each of them links back to CTS-1187.
- **Given** any ticket, **when** it's imported, **then** it has an id, a source, a title, its text, a status, a created date, and its versions where it has them ("8.4.0, 8.4.1" becomes two versions).
- **Given** the same files imported twice, **then** there are still 37 tickets.

## Out of scope

- Reading from the Jira and Zendesk APIs. See `keep-it-current.md`.
- Attachments.

## Depends on

Nothing.

## Open questions

- Zendesk's real export keeps comments apart from tickets. Does the API join them for us, or do we?
