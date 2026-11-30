# Research: the issue finder

Checked on 27 November 2026. Facts about products change monthly; check again before relying on any of them.

## What we have

The sample in `data/issue-finder/`: 11 Jira work items and 26 Zendesk tickets, June to November 2026.

- **Jira's CSV export repeats the `Comment` column**, once per comment. A CSV reader that keys rows by column name keeps only the last one.
- **Links go one way.** Jira has a custom field, `Zendesk Ticket IDs`; Zendesk has nothing pointing back.
- **Many repeats aren't linked.** Of the five contactless tickets, only two are linked to their bug, CTS-1187. The other three were solved by an agent who knew the workaround.
- **Customers and engineers use different words.** For the contactless problem: "tap transactions", "NFC tests", "wave payments", "card not presented", "no card", "Card not detected"; and in Jira, "CL: poll timeout".
- **Bodies are noisy.** Email signatures with confidentiality notices and phone numbers, log lines, and comments with no content ("Any update??").
- **The fix is usually in a comment**, often the last one, not in the description.
- **Dates come in two formats**: `22/Sep/26 9:14 AM` in Jira, ISO 8601 in Zendesk.

### The search we have

We had the agent search the sample by words, as a search box does, matching whole words and ignoring plurals and common words like "after". For the new ticket #48655's subject, "Contactless tests failing after update", 28 of the 36 other tickets match a word, and CTS-1187, the bug with the fix, comes 13th. For its error message, "card not detected", it finds two tickets about dirty contact readers, and not CTS-1187.

Jira's own text search is better than that, but not different in kind: it stems words ("tests" matches "test") and drops stop words, but it matches words, not meaning, and Atlassian says its fuzzy and proximity operators no longer have any effect. [1]

## The APIs

### Jira Cloud

- Search with JQL at `/rest/api/3/search/jql`. The old `/rest/api/3/search` has been removed and returns 410. [2]
- Pages come with a `nextPageToken`, not a total. Queries with no restriction are rejected, so ask for what changed: `updated >= "-1h"`. [2][3]
- Auth: an API token with basic auth, or OAuth 2.0. Scoped API tokens expire after 1 to 365 days. [4][5]
- Rate limits: 429 with `Retry-After`. API-token traffic is limited per second (100 requests a second for reads), not by the hourly points quota that applies to apps. [6]
- Links between work items come in `issuelinks`. Links to Zendesk are in our custom field.
- The UI's CSV export takes up to 10,000 work items at a time. [7]

### Zendesk

- The Search API returns at most 1,000 results. That's no good for reading everything; use the **incremental export** instead. [8]
- Incremental export: `/api/v2/incremental/tickets/cursor`, up to 1,000 tickets a page, 10 requests a minute. It **doesn't include comments**; they come from `/api/v2/incremental/ticket_events?include=comment_events`, or ticket by ticket from `/api/v2/tickets/{id}/comments`. [9][10]
- A comment with `public: false` is an internal note: what the triage agent would post. [10]
- Auth: OAuth is recommended. API tokens are now labelled deprecated, with no end date given. [11]
- Rate limits depend on the plan: 400 requests a minute on Growth and Professional. [12]

## MCP servers

- **Atlassian Rovo MCP Server**, generally available since February 2026, at `https://mcp.atlassian.com/v2/mcp`. It works with Cursor and ChatGPT, among others. It has tools to read, search (by JQL), create and edit Jira work items, and a `search` tool using Rovo's search by meaning, in beta, which uses Rovo credits. [13][14]
- **Zendesk Bridge**, Zendesk's MCP server, is in early access since 10 November 2026: free for now, over 400 tools, changes need a person to confirm. Cursor isn't in its list of clients. [15]
- Neither searches **across** Jira and Zendesk, and neither groups tickets into problems. An agent with both servers could search each in turn, by their own rules.

## Buy instead of build

- **Zendesk Copilot**, an add-on on Professional plans and up, includes "similar tickets", which finds related tickets "even when it's described in different words", and intelligent triage. £40 an agent a month, paid yearly, on the UK price list: £2,400 a year for five agents. [16][17] Without Copilot, Professional plans get five uses an agent a month of similar tickets and other AI features, from tickets solved in the last 90 days. [18]
- **Atlassian's AI in Jira** (Standard plans and up, included) can link similar work items and spot duplicates when one is created. [19] Rovo credits are included per user; extra credits cost $0.01 each from 3 December 2026. [20]
- Neither joins Jira to Zendesk. Copilot's similar tickets look back 90 days on the cheaper option, and both work on their own system's tickets only. That's the gap: but it's worth measuring Copilot on our golden set before building anything.

## Risks

- **Ticket text going to OpenAI**: customers' names, signatures and logs. The open question in `BRIEF.md` blocks anything beyond the sample.
- **Zendesk API tokens are deprecated.** Build on OAuth from the start.
- **Zendesk Bridge** may make part two easier when it's generally available. Its price is due in 2027.
- **Cursor and OpenAI**: SpaceX bought Cursor in August, and OpenAI has said it won't supply future models to it. On 27 November, OpenAI's models were still listed in Cursor, but the access was described as temporary. [21][22] This changes which model we use in Cursor, not what we build.

## Sources

Checked on 27 November 2026.

1. Atlassian, *Search for work items using the text field*: https://support.atlassian.com/jira-software-cloud/docs/search-for-work-items-using-the-text-field/
2. Atlassian, *Run JQL search query using Jira Cloud REST API*: https://confluence.atlassian.com/jirakb/run-jql-search-query-using-jira-cloud-rest-api-1289424308.html
3. Atlassian, *RFC-61: evolving search capabilities* (developer forum): https://community.developer.atlassian.com/t/rfc-61-evolving-search-capabilities-addressing-scalability-with-a-new-enhanced-search-api/83027
4. Atlassian, *Basic auth for REST APIs*: https://developer.atlassian.com/cloud/jira/platform/basic-auth-for-rest-apis/
5. Atlassian, *Manage API tokens*: https://support.atlassian.com/atlassian-account/docs/manage-api-tokens-for-your-atlassian-account/
6. Atlassian, *Rate limiting*: https://developer.atlassian.com/cloud/jira/platform/rate-limiting/
7. Atlassian, *Export over 10,000 work items*: https://support.atlassian.com/jira/kb/export-over-10-000-work-items-in-jira-cloud/
8. Zendesk, *Search API*: https://developer.zendesk.com/api-reference/ticketing/ticket-management/search/
9. Zendesk, *Incremental exports*: https://developer.zendesk.com/api-reference/ticketing/ticket-management/incremental_exports/
10. Zendesk, *Ticket comments*: https://developer.zendesk.com/api-reference/ticketing/tickets/ticket_comments/
11. Zendesk, *Security and authentication*: https://developer.zendesk.com/api-reference/introduction/security-and-auth/
12. Zendesk, *Rate limits*: https://developer.zendesk.com/api-reference/introduction/rate-limits/
13. Atlassian, *Rovo MCP Server is generally available*: https://www.atlassian.com/blog/announcements/atlassian-rovo-mcp-ga
14. Atlassian, *Supported tools*: https://support.atlassian.com/atlassian-rovo-mcp-server/docs/supported-tools/
15. Zendesk, *Zendesk Bridge FAQ (early access)*: https://support.zendesk.com/hc/en-us/articles/11458059060250-Zendesk-Bridge-FAQ-EAP
16. Zendesk, *About Zendesk Copilot*: https://support.zendesk.com/hc/en-us/articles/5524125586330-About-Zendesk-Copilot
17. Zendesk, *Pricing* (UK): https://www.zendesk.co.uk/pricing/
18. Zendesk, *AI features without Copilot*: https://support.zendesk.com/hc/en-us/articles/11067998961050
19. Atlassian, *Atlassian Intelligence features in Jira*: https://support.atlassian.com/organization-administration/docs/atlassian-intelligence-features-in-jira-software/
20. Atlassian, *Rovo usage limits*: https://support.atlassian.com/rovo/docs/rovo-usage-limits/
21. OpenAI, *Our decision on Cursor following its acquisition by SpaceX*: https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/
22. Cursor, *Models*: https://cursor.com/docs/models

**Couldn't check:** Atlassian's plan prices (its pricing page wouldn't load), Zendesk Copilot's US price, and whether Zendesk Bridge has a tool that searches tickets.
