# Problem areas

**Who:** the support lead, monthly, and the engineering lead.
**Why:** to see which problems keep coming back, so the team can fix the causes.

## Acceptance criteria

- **Given** the tickets from June to November 2026, **when** problem areas are made, **then** the list includes:
  - contactless tests failing after upgrading to 8.4: #48362, #48375, #48433, #48470, #48655, with CTS-1187
  - licences rejected after a Windows update: #47988, #48031, #48488, with CTS-1164
  - files missing from a release package: #48025, #48057, #48066, #48379, #48402, #48526, with CTS-1172 and CTS-1190
  - wrong characters in the PDF report: #47912, #48381, #48441, with CTS-1150
- **Given** #48405 (the dongle driver), **when** problem areas are made, **then** it isn't in the licence problem.
- **Given** each problem, **then** it has a name in plain words, its ticket count, a count by month, and its Jira work items.
- **Given** a problem with no Jira work item, **then** it's marked "no bug raised".
- **Given** tickets that belong to no problem, such as #48140 (an invoice), **then** they're left out, not forced into one.

## Out of scope

- Charts. A table first.

## Depends on

- `ticket-cards.md`

## Open questions

- Is "files missing from a release package" one problem or two (an applet, and an ICC document)? The engineering lead should decide; it changes the counts.
