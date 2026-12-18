# Search page

**Who:** support engineers, engineers and the support lead.
**Why:** one place to search and to see problem areas, without installing anything in Zendesk.

## Acceptance criteria

- **Given** the page, **when** I type `48655` and press Enter, **then** I see the ticket's subject, then its similar tickets as in `find-similar-tickets.md`, in under five seconds.
- **Given** a result, **then** it shows its id, its title, Jira or Zendesk, its status, and how it was fixed, with the fix first; and its id links to the ticket in Jira or Zendesk.
- **Given** a number that isn't a ticket, such as `99999`, **when** I search, **then** it says no ticket has that number, and offers to search the text instead.
- **Given** the **Problem areas** view and a period, **then** I see the table from `problem-areas.md`, and clicking a problem shows its tickets.
- **Given** the page on a laptop screen, **then** five results fit without scrolling.

## Out of scope

- A Zendesk sidebar app. Later, if the Zendesk question in `BRIEF.md` allows it.
- Logins, on the first version, which runs on an internal server.

## Depends on

- `find-similar-tickets.md`, `problem-areas.md`

## Open questions

- Is an internal server with no login acceptable? Ask whoever owns IT security (Module 8).
