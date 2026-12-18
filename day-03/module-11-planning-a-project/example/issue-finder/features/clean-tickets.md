# Clean tickets

**Who:** the search, and anyone reading a ticket through `get_ticket`.
**Why:** email signatures, confidentiality notices and log lines fill ticket bodies, and they look alike across unrelated tickets.

## Acceptance criteria

- **Given** #48031, **when** it's cleaned, **then** the text has no confidentiality notice and no phone number, and still has "LIC-17: hardware mismatch".
- **Given** #48375, **when** it's cleaned, **then** the four log lines are kept apart from the text, as the ticket's log, and the text says "NFC test cases stop with TIMEOUT before the card is read".
- **Given** #48655, **when** it's cleaned, **then** "Please consider the environment before printing this email" is gone.
- **Given** a ticket with no signature, such as #48066, **when** it's cleaned, **then** its text is unchanged.

## Out of scope

- Removing customers' names from the text. That depends on the open question in `BRIEF.md` about OpenAI.

## Depends on

- `import-tickets.md`

## Open questions

- Are there signatures we haven't seen? The sample has two. Check a month of real tickets.
