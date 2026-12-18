# The invoice inbox

The finished version of what Module 10 builds live: Larkspur Bakeries' accounts inbox, as four services and a backend for its web page. It's the fallback if the live build goes wrong, and each step has its own commit to start from.

## Run it

From the module folder:

```bash
uv run python app/start.py
```

Then open <http://127.0.0.1:8000>, sign in, and click **Check for new mail**. Each service's own API is at `/docs` on its port. To read the inbox again from the start, stop the services and delete `app/output/`.

| Service      | Port | Kind                       | Owns                                       |
| ------------ | ---- | -------------------------- | ------------------------------------------ |
| `bff`        | 8000 | Backend for the inbox page | Who is signed in                           |
| `purchasing` | 8001 | Plain code, REST and MCP   | Suppliers, contracts, orders, deliveries   |
| `invoices`   | 8002 | Plain code, REST and MCP   | Messages, decisions, approvals, the ledger |
| `extraction` | 8003 | One model call             | Nothing                                    |
| `disputes`   | 8004 | An agent                   | Nothing                                    |

Extraction and disputes need `OPENAI_API_KEY` in `.env` at the repo root. Without it, the e-invoices still go through.

## The steps

| Step | What it adds                                                       | Decision record                                                                                                     |
| ---- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| 1    | Where a model earns its keep                                       | [0001](decisions/0001-where-we-use-a-model.md)                                                                      |
| 2    | Four services and a BFF                                            | [0002](decisions/0002-services-and-a-bff.md)                                                                        |
| 3    | `purchasing` and `invoices`: every e-invoice decided with no model |                                                                                                                     |
| 4    | `extraction`: the model reads emails, the same rules decide        | [0003](decisions/0003-the-model-reads-the-code-decides.md)                                                          |
| 5    | `bff` and the page: sign-in, approval limits                       | [0004](decisions/0004-a-bff-for-the-inbox-page.md)                                                                  |
| 6    | `disputes`: an agent drafts replies over MCP; tracing and timeouts | [0005](decisions/0005-an-agent-for-supplier-questions.md), [0006](decisions/0006-timeouts-tracing-and-slow-work.md) |

To start from a step, find its commit with `git log --oneline -- day-03/module-10-architecture` and check out `app/` from it into a scratch folder.

`data/expected.json` says what should happen to each of the 23 messages. `tests/test_architecture.py` checks it.
