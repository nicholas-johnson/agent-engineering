# Brief: the issue finder

## The problem

When a ticket comes in, support can't tell quickly whether Corbel has had the same problem before. Zendesk and Jira each search by words, and customers and engineers use different words for the same thing: a customer's "tap payments time out" is an engineer's "CL poll timeout". So repeat problems get solved again from scratch, and nobody can say which problems keep coming back.

## Who it's for

- **Support engineers** (five, in Zendesk): "Have we seen this before, and what fixed it?"
- **Engineers** (eight, in Jira): "Is this new, or another case of a bug we know?"
- **The support lead**, each month: "Which problems cost us the most tickets?"

## What they do today

Search Zendesk, then Jira, then ask in the team chat whether anyone has seen it. Priya remembers most things. When she's away, a repeat problem can take a morning to recognise. The monthly problem report is put together by hand from tags, which are used inconsistently.

## What success looks like

- For a new ticket that repeats an old problem, the earlier ticket with the cause and fix is in the **top five results**, for at least **8 of 10** such tickets.
- Finding it takes **under a minute**, from the ticket number.
- When nothing similar exists, it says so, rather than showing five weak matches.
- A **monthly list of problem areas** that the engineering lead agrees with.

## Part two: tools and agent

- **MCP tools** that only read: search tickets, read a ticket, list problem areas. For use from Cursor and ChatGPT.
- An **agent** that looks at each new Zendesk ticket and drafts an internal note: the similar tickets, and any known fix. A support engineer approves each note before it's posted. It never writes to a customer.

## Out of scope

- Replying to customers.
- Changing tickets in Zendesk or Jira, other than posting an approved internal note.
- Other sources, such as email, Confluence and the release notes. Maybe later.

## Open questions

- Can ticket text go to OpenAI? It holds customers' names, email signatures and logs. **Owner:** the data protection lead.
- How far back should it go? Zendesk has tickets from 2019. **Owner:** the support lead.
- Can we install a Zendesk app, or must it be a separate page? **Owner:** whoever administers Zendesk.
- Who looks after it once it's built? **Owner:** the engineering lead.
