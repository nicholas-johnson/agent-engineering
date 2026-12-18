# Builds the large test set, data/cases.json, from templates, with the answers worked out in code.
# Run from the module folder: uv run python data/build_cases.py
# It also checks the hand-written golden set, data/golden.json, against the database and the policy.

import json
import random
import sqlite3
import sys
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE / "kerrick"))
from policy import MODELS, TOOL_PRICES, decide  # noqa: E402

SEED = 9
rng = random.Random(SEED)

database = sqlite3.connect(":memory:")
database.row_factory = sqlite3.Row
database.executescript((HERE / "kerrick" / "kerrick.sql").read_text())


def rows(query, *args):
    return [dict(row) for row in database.execute(query, args)]


def answer(query):
    # The first row, written the way a person would check for it: whole numbers without ".0".
    def written(value):
        if isinstance(value, float) and value.is_integer():
            return str(int(value))
        return str(value)

    return [written(value) for value in database.execute(query).fetchone()]


def expected_settlement(claim_id):
    claim = rows("SELECT * FROM claims WHERE id = ?", claim_id)[0]
    breaker = rows("SELECT * FROM breakers WHERE serial = ?", claim["serial"])[0]
    services = rows("SELECT * FROM services WHERE serial = ?", claim["serial"])
    tool = (rows("SELECT * FROM tool_steels WHERE id = ?", claim["tool_steel_id"]) or [None])[0]
    decision, credit, rule = decide(claim, breaker, services, tool)
    return {"decision": decision, "credit_gbp": credit, "rule": rule}


SPEC_FIELDS = {
    "oil flow": ("What oil flow does the {model} need?", "flow"),
    "working pressure": ("What working pressure does the {model} run at?", "pressure"),
    "weight": ("How much does the {model} weigh?", "weight"),
    "tool steel diameter": ("What diameter of tool steel does the {model} take?", "diameter"),
}
SPECS = {
    "KR 300": {"flow": ["15", "30"], "pressure": ["90", "120"], "weight": ["95"], "diameter": ["40"]},
    "KR 700": {"flow": ["30", "60"], "pressure": ["100", "130"], "weight": ["260"], "diameter": ["65"]},
    "KR 1200": {"flow": ["50", "90"], "pressure": ["120", "150"], "weight": ["620"], "diameter": ["85"]},
    "KR 2000": {"flow": ["80", "120"], "pressure": ["140", "170"], "weight": ["1150"], "diameter": ["115"]},
    "KR 3500": {"flow": ["120", "180"], "pressure": ["150", "180"], "weight": ["2050"], "diameter": ["140"]},
    "KR 5000": {"flow": ["170", "240"], "pressure": ["160", "190"], "weight": ["3300"], "diameter": ["160"]},
}
MATERIALS = {"concrete": "M", "reinforced concrete": "M", "asphalt": "M", "limestone": "C", "sandstone": "C",
             "shale": "C", "granite": "B", "basalt": "B", "oversize boulders": "B"}


def breaker_for(weight):
    return next(model for model, m in MODELS.items() if m["carrier"][0] <= weight <= m["carrier"][1])


cases = []


def add(kind, question, **answer):
    cases.append({"id": f"L{len(cases) + 1:03d}", "kind": kind, "question": question, **answer})


for model, specs in SPECS.items():
    for field, (template, key) in SPEC_FIELDS.items():
        add("spec", template.format(model=model), facts=specs[key])
for diameter, price in TOOL_PRICES.items():
    shape = rng.choice("MCB")
    add("spec", f"What's the list price of a T{diameter}-{shape}?", facts=[str(price)])

for _ in range(30):
    weight = rng.choice([w / 2 for w in range(2, 91)])
    material = rng.choice(list(MATERIALS))
    model = breaker_for(weight)
    part = f"T{MODELS[model]['diameter']}-{MATERIALS[material]}"
    add("selection", f"A customer has a {weight:g} t excavator and wants to break {material}. Which breaker and "
        "tool steel should they buy? Give the model and the part number.", facts=[model, part])

pairs = rng.sample([(m, s) for m in MODELS for s in ("quarry", "demolition", "plant hire", "construction")], 8)
for model, sector in pairs:
    sql = (f"SELECT COUNT(*) FROM breakers b JOIN customers c ON c.id = b.customer_id "
           f"WHERE b.model = '{model}' AND c.sector = '{sector}'")
    plural = {"plant hire": "plant hire firms", "construction": "construction firms", "quarry": "quarries",
              "demolition": "demolition contractors"}[sector]
    add("data", f"How many {model} breakers have we sold to {plural}?", sql=sql, facts=answer(sql))
for year in (2023, 2024, 2026):
    sql = f"SELECT COUNT(*) FROM breakers WHERE sold_on LIKE '{year}-%'"
    add("data", f"How many breakers did we sell in {year}?", sql=sql, facts=answer(sql))
for status in ("approved", "rejected"):
    sql = f"SELECT COUNT(*) FROM claims WHERE status = '{status}'"
    add("data", f"How many warranty claims have we {status}?", sql=sql, facts=answer(sql))
for year in (2024, 2025, 2026):
    sql = f"SELECT SUM(credit_gbp) FROM claims WHERE status = 'approved' AND opened_on LIKE '{year}-%'"
    add("data", f"How much did we credit on approved warranty claims opened in {year}?", sql=sql, facts=answer(sql))
for year in (2024, 2026):
    sql = (f"SELECT SUM(credit_gbp) FROM claims WHERE status = 'approved' AND part = 'tool steel' "
           f"AND opened_on LIKE '{year}-%'")
    add("data", f"How much did we credit on approved tool steel claims opened in {year}?", sql=sql,
        facts=answer(sql))
for model in ("KR 300", "KR 700", "KR 2000", "KR 3500", "KR 5000"):
    sql = f"SELECT ROUND(AVG(carrier_weight_t), 1) FROM breakers WHERE model = '{model}'"
    add("data", f"What's the average carrier weight of the {model}s we've sold, to one decimal place?", sql=sql,
        facts=answer(sql))
for customer in rng.sample([c["name"] for c in rows("SELECT name FROM customers") if c["name"] != "Dunmore Aggregates"],
                           5):
    sql = (f"SELECT COUNT(*) FROM breakers b JOIN customers c ON c.id = b.customer_id "
           f"WHERE c.name = '{customer.replace(chr(39), chr(39) * 2)}'")
    add("data", f"How many breakers has {customer} bought from us?", sql=sql, facts=answer(sql))

golden = json.loads((HERE / "golden.json").read_text())
golden_claims = {case["claim"] for case in golden if case["kind"] == "claim"}
for claim in rows("SELECT id FROM claims WHERE status = 'open' ORDER BY id"):
    if claim["id"] not in golden_claims:
        add("claim", f"Please settle claim {claim['id']}.", claim=claim["id"], **expected_settlement(claim["id"]))

(HERE / "cases.json").write_text(json.dumps(cases, indent=2) + "\n")
kinds = {kind: sum(case["kind"] == kind for case in cases) for kind in ("spec", "selection", "data", "claim")}
print(f"Wrote data/cases.json: {len(cases)} cases,", ", ".join(f"{n} {kind}" for kind, n in kinds.items()))

# A golden set can be wrong too: check every hand-written answer we can work out in code.
problems = []
for case in golden:
    if case["kind"] == "data" and answer(case["sql"]) != case["facts"]:
        problems.append(f"{case['id']}: the SQL gives {answer(case['sql'])}, not {case['facts']}")
    if case["kind"] == "claim":
        expected = expected_settlement(case["claim"])
        if {key: case[key] for key in expected} != expected:
            problems.append(f"{case['id']}: the policy says {expected}")
print("The golden set matches the database and the policy." if not problems else "\n".join(problems))
