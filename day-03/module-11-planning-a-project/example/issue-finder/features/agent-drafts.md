# Agent drafts

**Who:** a support engineer, approving the agent's work.
**Why:** a person decides what reaches Zendesk. The agent only suggests.

## Acceptance criteria

- **Given** the **Drafts** list, **then** each draft shows the new ticket, the similar tickets it found, the known fix and the suggested internal note.
- **Given** a draft, **when** I edit the note and click **Post**, **then** my version is posted to the ticket in Zendesk as an internal note, never as a public reply, and the draft leaves the list.
- **Given** a draft, **when** I click **Discard**, **then** nothing is posted and the draft leaves the list.
- **Given** a draft whose ticket has been solved since, **then** it's marked "already solved".
- **Given** any post or discard, **then** who did it, when, and what was posted are logged.

## Out of scope

- Posting without a person. Not in this version, whatever the numbers say.

## Depends on

- `triage-agent.md`, `search-page.md`

## Open questions

- Which Zendesk account posts the note: the engineer's own, or one for the issue finder?
