# The payment rules: plain code, so every invoice gets the same answer every time, however it arrived.

import re
from datetime import date, timedelta

OUR_DOMAIN = "larkspurbakeries.example"


def domain(email):
    return email.rsplit("@", 1)[-1].lower()


def decide(invoice, supplier, order, earlier, credits, sender, text):
    """Pay, query or reject an invoice, with the reasons.

    earlier: invoices we already had from this supplier. credits: credit notes against this invoice.
    text: the message itself, as it arrived.
    """
    if supplier is None:
        return {"action": "query", "reasons": ["We don't have this supplier on file."]}
    if any(other["number"] == invoice["number"] for other in earlier):
        return {"action": "reject", "reasons": [f"Duplicate: we already have {invoice['number']}."]}

    reasons = []
    if domain(sender) not in (domain(supplier["email"]), OUR_DOMAIN):
        reasons.append(f"Sent from {sender}, which isn't an address we hold for {supplier['name']}.")
    # Look for sort codes in the message itself too, so a model that misses new bank details can't cause a payment.
    sort_codes = set(re.findall(r"\b\d{2}-\d{2}-\d{2}\b", text))
    if (invoice.get("bank") and invoice["bank"] != supplier["bank"]) or sort_codes - {supplier["bank"]["sort_code"]}:
        reasons.append(
            f"The bank details aren't the ones we hold. Phone {supplier['name']} on {supplier['phone']} to check."
        )
    if not invoice.get("order"):
        reasons.append("No purchase order number.")
    elif order is None or order["supplier"] != supplier["id"]:
        reasons.append(f"{invoice['order']} isn't one of our orders with {supplier['name']}.")
    else:
        reasons += check_lines(invoice["lines"], supplier, order, credits)
    reasons += check_totals(invoice, supplier)

    credited = sum(credit["total"] for credit in credits)
    return {
        "action": "query" if reasons else "pay",
        "reasons": reasons,
        "amount": round(invoice["total"] - credited, 2),
        "due": str(date.fromisoformat(invoice["date"]) + timedelta(days=supplier["payment_days"])),
    }


def check_lines(lines, supplier, order, credits):
    delivered, credited = {}, {}
    for delivery in order["deliveries"]:
        for line in delivery["lines"]:
            delivered[line["item"]] = delivered.get(line["item"], 0) + line["quantity"]
    for credit in credits:
        for line in credit["lines"]:
            credited[line["item"]] = credited.get(line["item"], 0) + line["quantity"]

    reasons = []
    for line in lines:
        item = supplier["items"].get(line["item"])
        if item is None:
            reasons.append(f"\"{line['description']}\" isn't in our contract with {supplier['name']}.")
            continue
        if line["price"] > item["price"] + 0.005:
            reasons.append(f"{item['description']} at £{line['price']:.2f}: the contract price is £{item['price']:.2f}.")
        charged = line["quantity"] - credited.get(line["item"], 0)
        if charged > delivered.get(line["item"], 0):
            reasons.append(
                f"{charged} × {item['description']} charged, but {delivered.get(line['item'], 0)} delivered."
            )
    return reasons


def check_totals(invoice, supplier):
    # VAT at the rate the contract says, not the rate the invoice says.
    def rate(line):
        return supplier["items"].get(line["item"], line)["vat_rate"]

    net = round(sum(line["quantity"] * line["price"] for line in invoice["lines"]), 2)
    vat = round(sum(line["quantity"] * line["price"] * rate(line) / 100 for line in invoice["lines"]), 2)
    if abs(net + vat - invoice["total"]) > 0.01:
        return [f"The lines come to £{net + vat:.2f} with VAT, but the invoice says £{invoice['total']:.2f}."]
    return []


def decide_bank_change(supplier, sender):
    """Never change bank details because an email asked: it's the commonest invoice fraud."""
    if supplier is None:
        return {"action": "query", "reasons": ["We don't have this supplier on file."]}
    reasons = []
    if domain(sender) != domain(supplier["email"]):
        reasons.append(f"Sent from {sender}, which isn't an address we hold for {supplier['name']}.")
    reasons.append(
        f"Asks us to change {supplier['name']}'s bank details. Don't, because of an email: "
        f"phone them on {supplier['phone']}, the number we hold."
    )
    return {"action": "query", "reasons": reasons}


def decide_credit(credit, supplier, invoice):
    """A credit note reduces what we owe on one invoice."""
    if supplier is None:
        return {"action": "query", "reasons": ["We don't have this supplier on file."]}
    if invoice is None:
        return {"action": "query", "reasons": [f"It credits {credit['credits']}, which we don't have."]}
    return {
        "action": "credit",
        "reasons": [f"Takes £{credit['total']:.2f} off {credit['credits']}."],
        "amount": credit["total"],
    }
