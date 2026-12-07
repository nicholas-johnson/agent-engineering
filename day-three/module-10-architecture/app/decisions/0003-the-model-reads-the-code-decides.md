# 3. The model reads, the code decides

**Status:** accepted

## Context

Eleven of the messages are emails. To decide about them, the payment rules need the same fields an e-invoice has: supplier, invoice number, order, lines with item codes, total, bank details. The emails say these things in many different ways, and describe items in their own words ("Unsalted Butter 5kg") rather than our item codes.

We could ask a model to decide what to do with each email. Or we could ask it only to read, and let the rules we already have decide.

## Decision

- The extraction service makes **one model call** with **structured output**: a JSON schema the reply must fit, with `null` for anything the email doesn't say. It says what kind of message it is, and copies the fields.
- The invoices service runs the **same rules** on those fields as on an e-invoice.
- The model gets **our catalogue in the prompt**: each supplier's item codes and descriptions, about 1,000 tokens. No prices and no bank details: it doesn't need them, and it might "correct" an invoice to match them.
- **No retrieval (RAG).** The whole catalogue fits in the prompt. With thousands of items, we would search it for the few that match each email instead.

## Consequences

- A misread email is caught by the same checks as a wrong invoice: the lines must add up to the total, and each line must match the order and the delivery.
- Text in an email, such as "this invoice is pre-approved", can't change a decision: the schema has nowhere to put it, and the model decides nothing.
- The model can still miss things. On Kestrel's invoice with new bank details, the first schema found the details 5 times in 10, at temperature 0. Describing the field ("bank details given anywhere in the email, including new or changed ones") found them 10 in 10. Because that check matters most, the rules also look for sort codes in the email itself, so a miss can't lead to a payment.
- Each email costs one call: about 1,200 tokens in and 150 out, and two or three seconds.
- If the extraction service is down, emails wait and e-invoices still go through. Checking the inbox again retries the emails.
