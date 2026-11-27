# Issue finder

**From:** the support and engineering leads at Corbel Test Systems

Our Jira and Zendesk both have a search box, and the search on both is horrendous. When a ticket comes in, we want to find out quickly whether we've had the same problem before, what caused it and what fixed it. We'd also like to see which problems keep coming back, so we can target the areas that cause the most trouble.

A bot that does this would be a good start, and we could build out from there.

## Part two

Expose it as **MCP tools**, so Cursor, ChatGPT or an agent of our own can search and read our tickets too. Then, maybe, an **agent** that looks at each new ticket as it arrives.

## About Corbel

Corbel Test Systems makes the **Corbel Test Suite**, which payment terminal makers and acquirers use to test their terminals against the card schemes' test plans before certification. The suite drives a test rig: a terminal, a contact reader and a contactless reader, with test cards loaded from **card images**. Each release ships with the files the tests need: card applets, ICC documents (the data on each test card) and test plans.

Customers raise tickets in **Zendesk**. When support can't solve one, an engineer raises a bug or a story in **Jira**, and sometimes links the Zendesk tickets to it.

## What's here

| File | What it is |
|------|------------|
| `jira.csv` | 11 Jira work items from June to November 2026, as Jira's CSV export gives them (trimmed to the useful columns) |
| `zendesk.json` | 26 Zendesk tickets from the same months, each with its comments. Zendesk's own export keeps the comments separately; here they're joined to their ticket |

Both are made up. Corbel, its customers and its products are invented.
