# Not the same

**Who:** a support engineer who sees a wrong result.
**Why:** to find out where the search goes wrong, and to turn its mistakes into tests.

## Acceptance criteria

- **Given** a result on the page, **when** I click **Not the same**, **then** the ticket I searched with, the result, its place in the list and the time are saved, and the result is greyed out.
- **Given** saved clicks, **when** someone asks for them, **then** they come as one file, one click per line, that can be added to the golden set.
- **Given** a click by mistake, **when** I click again, **then** it's undone.

## Out of scope

- Using the clicks to change the ranking by themselves. A person decides what to do with them.

## Depends on

- `search-page.md`

## Open questions

- None yet.
