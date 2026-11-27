# Tool: list_problem_areas

**Who:** a model asked "what keeps going wrong?", or the support lead in ChatGPT.
**Why:** the monthly question, asked in a sentence.

## Acceptance criteria

- **Given** `since` 2026-09-01 and `until` 2026-11-30, **when** the tool is called, **then** the first problem is the contactless one, with five tickets and CTS-1187.
- **Given** each problem returned, **then** it has a name, a ticket count, counts by month, its Jira work items and its ticket ids.
- **Given** `until` before `since`, **when** the tool is called, **then** it returns an error that says so.
- **Given** any call, **then** nothing in Jira or Zendesk changes.

## Out of scope

- Charts.

## Depends on

- `problem-areas.md`

## Open questions

- None yet.
