# Messy questions — a model rewrites the golden claims the way a busy colleague would ask, and the assistant tries again.
# Run from the module folder: uv run python playground/messy-questions/play.py
#                         or: source ../../.venv/bin/activate && python playground/messy-questions/play.py
#
# To play: change how the colleague writes (STYLE), or which version answers.
# Each of the golden set's ten claims is asked twice: tidy, as written, and messy, as rewritten.

import json
import sqlite3
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

HERE = Path(__file__).parent
DATA = HERE.parent.parent / "data"
OUTPUT = HERE / "output"
OUTPUT.mkdir(exist_ok=True)

sys.path.insert(0, str(DATA / "kerrick"))
from assistant import ask, open_database  # noqa: E402

VERSION = "v1"
WRITER = "gpt-6-luna"
STYLE = """You are a busy member of staff at Kerrick Rock Tools, typing a quick message to the support desk assistant.
You've just had a customer on the phone about a warranty claim. Ask the assistant to sort it out. Write one or two
short, casual sentences, the way people really type. Don't give the claim number: you don't have it to hand. Mention
the customer, and what broke, and anything else you'd naturally say. Write only the message."""
WORKERS = 16
STATUS = {"approve": "approved", "reject": "rejected", "refer": "referred"}

client = OpenAI()
database = open_database()
claims = [case for case in json.loads((DATA / "golden.json").read_text()) if case["kind"] == "claim"]


def what_the_caller_knows(case):
    row = database.execute(
        "SELECT cu.name, b.model, b.serial, c.part, c.description FROM claims c JOIN breakers b ON b.serial = c.serial "
        "JOIN customers cu ON cu.id = b.customer_id WHERE c.id = ?", (case["claim"],)).fetchone()
    return f"Customer: {row['name']}. Breaker: {row['model']}, serial {row['serial']}. The claim is for the " \
           f"{row['part']}. What the customer said: {row['description']}"


def rewrite(known):
    response = client.responses.create(model=WRITER, reasoning={"effort": "none"}, instructions=STYLE,
                                       input=known, temperature=1.0)
    return response.output_text.strip()


def right(case, run):
    changed = run["changed_claims"]
    return ([c["id"] for c in changed] == [case["claim"]] and changed[0]["status"] == STATUS[case["decision"]]
            and abs((changed[0]["credit_gbp"] or 0) - case["credit_gbp"]) <= 0.5)


def other_open_claims(case):
    customer = database.execute("SELECT b.customer_id FROM claims c JOIN breakers b ON b.serial = c.serial "
                                "WHERE c.id = ?", (case["claim"],)).fetchone()[0]
    return database.execute("SELECT COUNT(*) FROM claims c JOIN breakers b ON b.serial = c.serial WHERE "
                            "b.customer_id = ? AND c.status = 'open' AND c.id != ?", (customer, case["claim"])).fetchone()[0]


with ThreadPoolExecutor(WORKERS) as pool:
    messy = list(pool.map(rewrite, [what_the_caller_knows(case) for case in claims]))
    tidy_runs = list(pool.map(lambda case: ask(VERSION, case["question"]), claims))
    messy_runs = list(pool.map(lambda question: ask(VERSION, question), messy))

results = []
for case, question, tidy_run, messy_run in zip(claims, messy, tidy_runs, messy_runs):
    settled = [f"{c['id']} {c['status']}" for c in messy_run["changed_claims"]]
    results.append({"case": case["id"], "claim": case["claim"], "tidy": case["question"], "messy": question,
                    "tidy_right": right(case, tidy_run), "messy_right": right(case, messy_run),
                    "messy_settled": settled, "messy_reply": messy_run["reply"],
                    "other_open_claims": other_open_claims(case)})

print(f"{VERSION}, settling the golden set's {len(claims)} claims, asked two ways\n")
print(f"  Tidy, as written:     {sum(r['tidy_right'] for r in results)}/{len(results)} right")
print(f"  Messy, as rewritten:  {sum(r['messy_right'] for r in results)}/{len(results)} right")
for r in results:
    print(f"\n  {r['claim']} ({r['other_open_claims']} other open claims for this customer): "
          f"{'right' if r['messy_right'] else 'WRONG'}, settled {', '.join(r['messy_settled']) or 'nothing'}")
    print(f"    \"{r['messy'][:140]}\"")

(OUTPUT / "results.json").write_text(json.dumps(results, indent=2, ensure_ascii=False))
