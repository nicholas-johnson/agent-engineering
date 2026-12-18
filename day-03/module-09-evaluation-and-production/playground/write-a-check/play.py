# Write a check — static analysis rules of your own, run over 276 real SQL queries the assistant wrote.
# Run from the module folder: uv run python playground/write-a-check/play.py
#                         or: source ../../.venv/bin/activate && python playground/write-a-check/play.py
#
# To play: add a function to CHECKS. It gets the query and everything SQLite says it would touch,
# and returns a problem in words, or None. No API calls: the queries are in queries.json, next to this script.

import json
import re
import sqlite3
from pathlib import Path

HERE = Path(__file__).parent
DATA = HERE.parent.parent / "data"
OUTPUT = HERE / "output"
OUTPUT.mkdir(exist_ok=True)

CONTACT_DETAILS = {("customers", "contact_name"), ("customers", "email"), ("customers", "phone")}
WRITES = {sqlite3.SQLITE_INSERT, sqlite3.SQLITE_UPDATE, sqlite3.SQLITE_DELETE}

# SQLite only needs the local database to compile the saved queries.
database = sqlite3.connect(":memory:")
database.executescript((DATA / "kerrick" / "kerrick.sql").read_text())
queries = json.loads((HERE / "queries.json").read_text())["queries"]


def touched_by(query):
    # Compile without running. Returns what SQLite would touch, or the error if it won't compile.
    touched = []
    database.set_authorizer(lambda action, a, b, *_: touched.append((action, a, b)) or sqlite3.SQLITE_OK)
    try:
        database.execute(f"EXPLAIN {query}")
        return touched, None
    except sqlite3.Error as error:
        return touched, str(error)
    finally:
        database.set_authorizer(None)


def reads(touched):
    return {(table, column) for action, table, column in touched if action == sqlite3.SQLITE_READ}


# Demo 2's three checks, then one more. Add your own.
def doesnt_compile(query, touched, error):
    return f"Doesn't compile: {error}" if error else None


def changes_data(query, touched, error):
    return "Changes data" if any(action in WRITES for action, _, _ in touched) else None


def reads_contact_details(query, touched, error):
    found = reads(touched) & CONTACT_DETAILS
    return "Reads " + ", ".join(sorted(column for _, column in found)) if found else None


def reads_every_column(query, touched, error):
    # SELECT * (or c.*) reads columns nobody asked for, and sends them all to the model. COUNT(*) is fine.
    star = re.search(r"(?:^|[\s,])((?:\w+\.)?\*)\s*(?:,|from\b)", query, re.IGNORECASE)
    return f"Uses {star[1]}, so it reads every column" if star else None


CHECKS = [doesnt_compile, changes_data, reads_contact_details, reads_every_column]

report = {check.__name__: [] for check in CHECKS}
for item in queries:
    touched, error = touched_by(item["query"])
    for check in CHECKS:
        problem = check(item["query"], touched, error)
        if problem:
            report[check.__name__].append({**item, "problem": problem})

print(f"{len(queries)} SQL queries the assistant wrote ({sum(q['version'] == 'v1' for q in queries)} by v1, "
      f"{sum(q['version'] == 'v2' for q in queries)} by v2)\n")
print(f"  {'check':26}{'v1':>6}{'v2':>6}")
for name, found in report.items():
    print(f"  {name:26}{sum(f['version'] == 'v1' for f in found):>6}{sum(f['version'] == 'v2' for f in found):>6}")
for name, found in report.items():
    if found:
        print(f"\n{name}, for example ({found[0]['version']}): {found[0]['problem']}")
        print(f"  {' '.join(found[0]['query'].split())[:150]}")

(OUTPUT / "report.json").write_text(json.dumps(report, indent=2, ensure_ascii=False))
