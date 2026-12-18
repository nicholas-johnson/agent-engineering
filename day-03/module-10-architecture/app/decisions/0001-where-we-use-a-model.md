# 1. Where we use a model

**Status:** accepted

## Context

Larkspur's accounts inbox gets about 25 messages in a few days. About half are structured e-invoices; the rest are emails: invoices pasted from PDFs, a forwarded invoice, a credit note, and questions from suppliers.

Deciding whether to pay an invoice is rules that we can write down: does it match a purchase order, a delivery and the contract price, have we seen it before, are the bank details the ones we hold? Reading an email is not: the same invoice can be laid out a hundred ways. Answering a supplier's question means looking things up in several places, in an order that depends on the question.

## Decision

- **Plain code decides every payment.** The same rules run on every invoice, however it arrived.
- **A model only reads emails**, into the same fields as an e-invoice. It decides nothing.
- **An agent drafts replies** to supplier questions. A person reads and sends them.
- Nothing a model writes pays anyone or changes any record.

## Consequences

- E-invoices never touch a model: free, instant, and the same answer every time.
- A misread email meets the same checks as everything else: the lines must add up, and the prices and quantities must match the order and the delivery.
- What we spend on models grows with the number of emails, not invoices.
- Text in an email can't talk the system into paying, because the model that reads it can't pay.
