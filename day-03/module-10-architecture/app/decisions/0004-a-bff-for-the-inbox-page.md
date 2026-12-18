# 4. A BFF for the inbox page

**Status:** accepted

## Context

The inbox page needs data from two services (messages from invoices, supplier names from purchasing), needs to know who is signed in, and must never hold an API key. Each user can approve payments up to a limit: £5,000 for a clerk, £50,000 for the finance manager.

The options:

- **The page calls each service itself.** Every service then faces the internet, handles sign-in, and allows the page's origin. The page makes several calls and stitches the answers together.
- **An API gateway** in front of the services. It routes calls and can check sign-in, but it doesn't shape answers for one page.
- **A backend for frontend (BFF):** a small service that belongs to this one page.

## Decision

A BFF. It:

- signs people in and keeps their session in a cookie the page's JavaScript can't read;
- answers each of the page's needs in one call, such as `/api/inbox`: messages, supplier names, and whether this person may approve each one;
- passes who the user is (name and approval limit) to the invoices service with every approval;
- holds no API keys. Only extraction and disputes do.

The **invoices service enforces the limit**, not the BFF or the page. The page only hides the button.

## Consequences

- The services never face the internet, and the page needs to know about only one backend.
- A second front end, such as a phone app, would get its own BFF rather than bending this one.
- Approving twice returns the first approval rather than paying twice: approval is **idempotent**.
- The invoices service trusts the identity headers because only the BFF can reach it. In production that trust should be a **signed token** (a JWT) that each service checks, so a service tricked into calling another can't claim to be anyone.
- One more hop: the BFF must pass on the services' errors (a 403 for "over your limit") as they are, rather than hiding them.
