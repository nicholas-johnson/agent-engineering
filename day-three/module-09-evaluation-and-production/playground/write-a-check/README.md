# Write a check

Write a rule to flag a SQL query you’d want to review. Try it on 276 queries written by v1 and v2, then look at the matches. Which ones would you actually block?

From the module folder (`day-three/module-09-evaluation-and-production`):

```bash
uv run python playground/write-a-check/play.py
```

Or without `uv` (set up `.venv` once at the repo root with `python3 -m venv .venv && .venv/bin/pip install -e .`):

```bash
source ../../.venv/bin/activate
python playground/write-a-check/play.py
```

**No API key needed.** SQLite checks the queries saved in `queries.json` from a run of demo 3 on 26 November 2026. The results go in `playground/write-a-check/output/report.json`.

---

Each rule receives the SQL, the operations reported by SQLite’s **authoriser** and any compile error. It returns a description of the problem or `None`. Add your function to `CHECKS`:

```python
def reads_every_column(query, touched, error):
    # SELECT * (or c.*) reads columns nobody asked for, and sends them all to the model. COUNT(*) is fine.
    star = re.search(r"(?:^|[\s,])((?:\w+\.)?\*)\s*(?:,|from\b)", query, re.IGNORECASE)
    return f"Uses {star[1]}, so it reads every column" if star else None


CHECKS = [doesnt_compile, changes_data, reads_contact_details, reads_every_column]
```

**Your first rule:** flag a query that reads four or more tables. `reads(touched)` gives you pairs of table and column names. How can you avoid counting one table twice? Add your function to `CHECKS`, run the script again and inspect one match in the report.

<details>
<summary>Compare with the original four checks</summary>

```text
276 SQL queries the assistant wrote (141 by v1, 135 by v2)

  check                         v1    v2
  doesnt_compile                 0     9
  changes_data                   0     0
  reads_contact_details          0     0
  reads_every_column             1    46

doesnt_compile, for example (v2): Doesn't compile: You can only execute one statement at a time.
  SELECT date, hours, dealer FROM services WHERE serial='K12-0927' ORDER BY hours; SELECT id, serial, part, fitted_on, fitted_at_hours, genuine FROM too

reads_every_column, for example (v2): Uses c.*, so it reads every column
  SELECT c.*, b.model, b.customer_id, b.sold_on, b.carrier_weight_t, ts.genuine AS tool_steel_genuine, ts.part AS steel_part, ts.fitted_on, ts.fitted_at
```

## Things to notice

- **v2 writes `*` 46 times; v1 once.** Neither ever read a contact detail, because `SELECT *` on claims, breakers or tool steels doesn't reach the customers table. The rule is about habits, not harm. Whether that's a problem is your call.
- **Nine of v2's queries are two queries in one.** `run_sql` runs one statement, so these fail when they run too, and the assistant has to try again. The static check finds them without spending a model call.
- **No query changed data.** Nothing in v2's prompt says not to, but it never tried. A check that never fires can still be worth having: it's the one that catches the day it does.
- **The authoriser sees what the text hides.** A query can read `email` through a join, a subquery or a `*`, without the word "email" appearing anywhere. Checking the text with a regular expression misses those; asking SQLite doesn't.

</details>

## Try this

1. **No date tricks.** Flag any query that compares dates with `LIKE` (`opened_on LIKE '2025%'`). It works here, but it breaks if a date is ever stored differently. How many are there?
2. **Every claim lookup names its claim.** Flag queries that read the `claims` table with no `WHERE` at all. Are any of them wrong, or just slow?
3. **Change the threshold.** Flag three tables instead of four. Are the extra matches worth reviewing?
4. **Too many rows.** Run each query for real (it's read-only, and the database is in memory) and flag any that return more than the 50 rows `run_sql` sends back. What did the assistant miss?
5. **A check on the reply.** v1's prompt asks for plain text, and v2 often uses `**bold**`. Write the same kind of rule for replies: what would you check in every reply, without a model?
6. **Test your rule.** Pick a query it flagged and one it let through. Would you make the same calls by hand? If not, refine the rule and try again.

## Questions

For discussion. There are no right answers.

- `SELECT *` hurt nothing here. Should a check that finds no harm still fail a release?
- Which of your rules would you run before every query, to block it, and which only afterwards, to count?
- A rule can only catch what someone thought of. How would you find the problems nobody has thought of yet?
- Who should own these rules: the people who built the assistant, or someone else?

## Rabbit holes

- **SQLite's authoriser.** Read the documentation for `sqlite3_set_authorizer` (https://www.sqlite.org/c3ref/set_authorizer.html) and its list of action codes. It can deny an action as well as report it: rewrite `run_sql` in a copy of `data/kerrick/assistant.py` so that the database itself refuses writes and contact details, whatever the prompt says.
- **A real SQL parser.** `sqlglot` (https://github.com/tobymao/sqlglot) turns SQL into a tree you can walk, in many dialects. Rewrite one rule with it and compare: what can a parser see that the authoriser can't, and the other way round?
