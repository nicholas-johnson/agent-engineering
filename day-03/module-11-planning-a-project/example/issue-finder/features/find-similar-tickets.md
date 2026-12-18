# Find similar tickets

**Who:** a support engineer with a new ticket, or an engineer with a bug.
**Why:** to see whether Corbel has had this problem before, and what fixed it.

## Acceptance criteria

- **Given** #48655 ("Contactless tests failing after update"), **when** I search with its number, **then** CTS-1187 is in the top five, and so are at least two of #48362, #48375, #48433 and #48470.
- **Given** the text "tap payments time out since the upgrade", **when** I search with it, **then** CTS-1187 is in the top five.
- **Given** #48405 (the licence dongle), **when** I search, **then** CTS-1193 is ranked above CTS-1164. They share words, but they're different problems.
- **Given** #48291 ("Card not detected in reader", dirty contacts), **when** I search, **then** CTS-1187 is not in the top three.
- **Given** a Jira bug and Zendesk tickets that are linked or about the same problem, **when** they're all in the results, **then** they're shown together as one group, the Jira bug first.
- **Given** "Can we have the report in dark mode?", **when** I search, **then** it says nothing similar was found, and shows at most one result, marked as not close.
- **Given** any search, **then** the ticket I searched with is not in its own results.
- **Given** ten repeat tickets with known answers (the golden set), **when** each is searched, **then** at least eight have their answer in the top five.

## Out of scope

- Searching attachments.

## Depends on

- `ticket-cards.md`

## Open questions

- What counts as "not close"? We need a threshold, set from the golden set, not guessed.
