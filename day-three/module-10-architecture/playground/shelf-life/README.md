# Shelf life

> **Storekeeper:** “Since the server upgrade I can't print our use-by list. I need to rerun the report for the morning of 13 December 2026. Can you get it back?”

**Upgrade · 30–45 minutes · Claude Code and modern PHP, Python or .NET.** Here the original may not run. Your job is to explain what you can establish without it.

## Start with the broken job

From the module folder, [make a working copy](../README.md#start-with-a-clean-project) of `shelf.php` and `stock.csv`:

```sh
node playground/start.mjs shelf-life
cd ~/fenwick-labs/shelf-life
claude
```

If PHP is already available, try `php shelf.php` in a second terminal. Save the output or error. Otherwise start with the source. You needn't install an obsolete runtime. Pick one stock item and work out its use-by date by hand.

## Give Claude the job

> The store needs the same use-by report for 13 December 2026 on a supported runtime. Read shelf.php and stock.csv. Separate runtime problems from rules that affect the report. Trace one item from input to output. Don't edit anything yet.

Ask Claude for `BEHAVIOUR.md`. Mark what you observed, what you inferred and what you still need to ask the storekeeper. Agree the date, inclusion rule, identifiers, sort order and column formats. Name the replacement in the next prompt.

> Turn our agreement into tests using the dates we worked out by hand. Then build the replacement in Python and run the tests. Keep the original script. Show me how to repeat the report tomorrow without changing the result.

## Check it yourself

Run the command twice. Check `sku,name,use_by,days_over`, row order and the dates. Next, substitute [the second store's stock](checks/second-store.csv) for `stock.csv` in the copy. Check the month and year boundaries on a calendar.

<details>
<summary>Hints and independent checks — open after your first run</summary>

The class-name constructor, `each()` and `create_function()` are clues to the PHP dialect. Look at `add_days`, the comparison with the report date and the sort separately.

These are **calendar calculations**, not output captured on legacy PHP. The first report should list `A4-100` (11 December, 2 days over), `C1-7` (13 December, 0) and `a4-100` (1 December, 12), in that order. Print dates as `dd/MM/yyyy`.

The second should list `B7` (12 December, 1), `F2` (13 December, 0) and `f2` (10 December, 3). Tea is due on the 14th.
</details>

## Try this

1. Add a product packed on 28 February in a leap year.
2. Test a product with a shelf life of zero.
3. Let the storekeeper specify the report date. Keep the original as a regression test.
4. Ask for separate “due today” and “overdue” lists. Check that nothing is lost.
5. Agree how to handle an impossible packed date before writing the test for it.

## Questions

For discussion. There are no right answers.

- What would convince the storekeeper if the original server no longer existed?
- When should an item due today appear on a morning list?
- Which assumptions would a successful test run leave unresolved?

## Further reading

**PHP. [Migrating from PHP 7.4 to PHP 8.0](https://www.php.net/manual/en/migration80.incompatible.php).** After investigating, check your diagnosis against the list of incompatible changes.
