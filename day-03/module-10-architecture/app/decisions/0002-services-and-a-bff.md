# 2. Four services and a BFF

**Status:** accepted

## Context

The parts of the inbox behave differently:

- The payment rules are fast, free and the same every time. They change when the finance team changes a rule.
- Reading an email takes seconds, costs money, and gives a slightly different answer when the prompt or the model changes.
- Drafting a reply takes longer, makes several model calls, and varies most of all.

One web page uses all of it: the accounts team's inbox.

## Decision

Four services, each owning its own data, and a backend for the page:

| Service | Owns | Kind |
|---------|------|------|
| **purchasing** | Suppliers, contracts, purchase orders, deliveries | Plain code |
| **invoices** | Messages, decisions, approvals, the ledger | Plain code |
| **extraction** | Nothing: email text in, invoice fields out | One model call |
| **disputes** | Nothing: a question in, a draft reply out | An agent |
| **BFF** | Who is signed in | Backend for the inbox page |

A service never reads another's data directly. It asks the service that owns it.

## Consequences

- The model parts can change, scale or fail without touching the payment rules. If the model provider is down, e-invoices still go through.
- Each service can be tested on its own, and the payment rules can be tested without a model.
- More moving parts: five processes, calls over the network that can be slow or fail, and timeouts to set at every hop.
- Anything every service needs, such as who the user is or a request ID for tracing, has to be passed along and added to each service.
- At this size, one well-organised program (a **modular monolith**) would also work. We split it because the model parts change and fail differently from the rules, and because a bigger version of this system would be split the same way.
