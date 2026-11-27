# UX: the issue finder

## Where each person uses it

| Who | Where | Why |
|-----|-------|-----|
| Support engineer | A web page first; a Zendesk sidebar app later | A page needs nothing from the Zendesk admin. The sidebar is better, because the ticket is already open, but it waits on the open question about Zendesk apps |
| Engineer | The same web page, from a Jira ticket's number | Engineers are in Jira, but a second app isn't worth it for eight people |
| Support lead | The page's **Problem areas** view | Monthly, at a desk |
| Anyone in Cursor or ChatGPT | The MCP tools | Asking in their own words, mid-task |
| The agent | Runs on each new Zendesk ticket; its notes wait in a **Drafts** list on the page | A person approves each note before it reaches Zendesk |

## Journey 1: have we seen this before?

Lena at Northgate Terminals raises #48655: since installing 8.4, every contactless test fails with "Card not detected". Sam picks it up.

1. Sam opens the issue finder and types `48655`. (Or pastes the ticket's text, if it isn't in Zendesk yet.)
2. The page shows the ticket's subject, so Sam knows it read the right one, then up to five similar tickets, the closest first.
3. Each result shows: its number and title, Jira or Zendesk, its status, and **how it was fixed**, in one line: "Fixed in 8.4.2. Workaround: poll timeout 500 ms." The fix comes first, because it's what Sam came for.
4. A Jira bug and the Zendesk tickets linked to it, or about the same problem, are grouped together: "CTS-1187 and 4 customer tickets".
5. Sam clicks through to CTS-1187 in Jira to read it, then replies to Lena in Zendesk.

**When it finds nothing close:** "Nothing similar. The closest is #48291, *Card not detected in reader*, but it's a different problem." One weak result, labelled as weak, instead of five.

**When it gets it wrong:** each result has a **Not the same** button. Sam's click is saved, with the ticket numbers, so the team can see where it goes wrong and add the case to the tests.

## Journey 2: what keeps coming back?

1. The support lead opens **Problem areas** and picks a period: the last three months.
2. The page lists problems, most tickets first. Each has a name in plain words ("Contactless tests fail after upgrading to 8.4"), a ticket count, a count by month, and the Jira bug behind it, if there is one.
3. Clicking a problem shows its tickets.
4. Problems with no Jira bug are marked: those are the ones nobody is fixing.

## Journey 3: the agent's drafts

1. A new ticket arrives in Zendesk. Within five minutes, the agent has searched for similar tickets and written a draft note.
2. The draft appears in **Drafts** on the page: the new ticket, the similar ones it found, the known fix, and a suggested internal note.
3. A support engineer edits it if needed and clicks **Post**, or **Discard**. Only **Post** writes to Zendesk, and only as an internal note.
4. If the agent finds nothing close, it writes no draft. A list of empty drafts would train people to ignore them.

## Part two's user: the model

The model reads each tool's name and description and nothing else when it decides what to call. So they're written for it.

| Tool | Description | Inputs | Returns |
|------|-------------|--------|---------|
| `search_tickets` | Find Corbel support tickets and Jira work items about the same problem as some text, by meaning, not by words. Use it to answer "have we seen this before?" | `text`: a problem described in any words; `limit`: at most 10 | For each match: its id, title, source (Jira or Zendesk), status, how it was fixed, and how similar it is, from 0 to 1 |
| `get_ticket` | Read one ticket or work item in full: its description, comments, status, versions and links | `id`: a Zendesk number like 48655 or a Jira key like CTS-1187 | The ticket, cleaned of email signatures, with log lines kept separately |
| `list_problem_areas` | List the problems that keep coming back, with how many tickets each caused, by month | `since`, `until`: dates | For each problem: a name, a ticket count, counts by month, its Jira bug if any, and its ticket ids |

All three only read. The agent's one write, posting a note, is not a tool the model can call: it happens when a person clicks **Post**.

## The mock-up

`mockup.html` shows journeys 1 and 2 with tickets from `data/issue-finder/`. Open it in a browser.
