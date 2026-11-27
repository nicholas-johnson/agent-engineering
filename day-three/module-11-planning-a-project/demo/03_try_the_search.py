# Run from the module folder: uv run python demo/03_try_the_search.py
import csv
import json
import re
from pathlib import Path

HERE = Path(__file__).parent
DATA = HERE.parent / "data" / "issue-finder"
OUTPUT = HERE / "output"

NEW_TICKET = 48655
SEARCHES = ["contactless tests failing after update", '"card not detected"']
THE_FIX = "CTS-1187"
SHOW = 5
STOP_WORDS = {"a", "an", "and", "the", "to", "of", "in", "on", "for", "after", "is", "it", "with"}


def words(text):
    # Lower case, and ignore plurals: "tests" matches "test".
    found = re.findall(r"[a-z0-9][a-z0-9.\-]*", text.lower())
    return [w[:-1] if w.endswith("s") and len(w) > 3 else w for w in found]


def load_tickets():
    tickets = []
    with open(DATA / "jira.csv", encoding="utf-8") as f:
        rows = csv.reader(f)
        next(rows)
        for row in rows:
            tickets.append({"id": row[0], "title": row[2], "text": " ".join(row[2:])})
    for ticket in json.loads((DATA / "zendesk.json").read_text(encoding="utf-8")):
        bodies = " ".join(comment["body"] for comment in ticket["comments"])
        tickets.append({"id": f"#{ticket['id']}", "title": ticket["subject"], "text": ticket["subject"] + " " + bodies})
    return tickets


def score(search, text):
    if search.startswith('"'):
        phrase = " ".join(words(search.strip('"')))
        return 1 if phrase in " ".join(words(text)) else 0
    terms = {w for w in words(search) if w not in STOP_WORDS}
    return len(terms & set(words(text)))


tickets = load_tickets()
new = next(t for t in tickets if t["id"] == f"#{NEW_TICKET}")
others = [t for t in tickets if t is not new]

results = {}
print(f"New ticket {new['id']}: {new['title']}")
for search in SEARCHES:
    ranked = sorted(others, key=lambda t: score(search, t["text"]), reverse=True)
    hits = [t for t in ranked if score(search, t["text"]) > 0]
    results[search] = [{"id": t["id"], "title": t["title"], "score": score(search, t["text"])} for t in hits]
    print(f"\nSearch: {search}  ({len(hits)} results)")
    for t in hits[:SHOW]:
        print(f"  {t['id']:<9} {t['title']}")

fix = next(t for t in tickets if t["id"] == THE_FIX)
print(f"\nThe fix is in {THE_FIX}: {fix['title']}")
for search, hits in results.items():
    ids = [hit["id"] for hit in hits]
    place = f"{ids.index(THE_FIX) + 1} of {len(ids)}" if THE_FIX in ids else "not found"
    print(f"  {search}: {place}")

OUTPUT.mkdir(exist_ok=True)
(OUTPUT / "03_try_the_search.json").write_text(json.dumps(results, indent=2, ensure_ascii=False), encoding="utf-8")
