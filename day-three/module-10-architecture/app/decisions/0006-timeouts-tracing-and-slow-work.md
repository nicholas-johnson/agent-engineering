# 6. Timeouts, tracing and slow work

**Status:** accepted

## Context

One click in the page can reach four services, and two of them wait for a model. Something will be slow or down, and when it is, we need to know where.

## Decision

- **A timeout for each hop**, set for what is behind it: 5 seconds for purchasing, which answers in milliseconds; 60 seconds for extraction, which waits for a model; and a 60-second *read* timeout for the BFF's stream from the agent, which can go quiet while the model thinks. The default of 5 seconds would cut a draft off part-way.
- **A request ID for every request from the page.** The BFF makes one, every service logs it with each request, and passes it on in an `X-Request-Id` header. One click on *Check for new mail* gave 97 log lines across the BFF, invoices, purchasing and extraction, all with the same ID.
- **Slow work in the background.** Reading the inbox takes about 30 seconds, so checking for mail returns at once and the page asks again every 1.5 seconds, rather than holding one request open.
- **Retry by asking again.** A message that failed, because extraction was down or slow to start, is read again the next time anyone checks for mail. E-invoices don't wait for it.

## Consequences

- The tracing code is copied into all five services. That's the price of splitting: in production it would come from a shared library, or from OpenTelemetry.
- The agent's MCP calls don't carry the request ID, because our MCP client doesn't send extra headers. OpenTelemetry's trace context would follow them too.
- Timeouts that are too short fail working requests; ones that are too long leave people waiting on a dead service. Each one is a decision, and it belongs to the call, not to a library default.
