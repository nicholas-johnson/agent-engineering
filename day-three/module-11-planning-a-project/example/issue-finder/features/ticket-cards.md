# Ticket cards

**Who:** the search and the problem areas.
**Why:** a long thread buries the problem. A short card per ticket, in the same words every time, is easier to compare than the threads themselves.

## Acceptance criteria

- **Given** any ticket, **when** its card is made, **then** the card has: the **symptom** in a sentence, the **cause** and the **fix** if the ticket says them (or "not known"), the **versions** affected, and the **component**.
- **Given** #48433 ("card not presented" for "wave payments"), **when** its card is made, **then** the symptom mentions contactless, and the fix says the poll timeout is set to 500 ms.
- **Given** CTS-1187, **when** its card is made, **then** the fix is "Fixed in 8.4.2" and the workaround is "Poll timeout 500 ms".
- **Given** #48622 ("Any update??"), **when** its card is made, **then** the symptom is "not known", not a guess.
- **Given** a ticket whose card has been made, **when** the ticket hasn't changed, **then** the card isn't made again.

## Out of scope

- Showing cards to people. They're for searching; people see the tickets.

## Depends on

- `clean-tickets.md`

## Open questions

- Is the cost per card acceptable for every ticket since 2019? See `TECH.md`.
