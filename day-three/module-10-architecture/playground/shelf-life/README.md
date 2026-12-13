# Shelf life

A dry store's morning list, in **PHP 4.4**. That release was July 2005. PHP 4 itself was finished in 2008. The file is the course's copy of that dialect: a class whose constructor is the class's name, `each()` to walk the file, and `create_function()` to sort. None of those three survive in PHP 8.

It reads `stock.csv` and prints products on or past their use-by. The morning in the constructor is 13 December 2026, so the list is not "the day you run it".

**Needs:** PHP 5.6 or older, if you want this file to run as it stands. PHP 8.6.0 is the current release (19 November 2026), checked at [php.net/supported-versions](https://www.php.net/supported-versions.php) on 13 December 2026.

Pick the replacement before you open a chat, and name it. One of these:

- PHP 8.6, if you want to stay in PHP
- a Python script
- a .NET console

Same CSV, same morning, same three lines, until you have decided to change who is on the list.

Copy it out before an agent edits it:

```bash
cp -R playground/shelf-life ~/shelf-life && cd ~/shelf-life && git init -q && git add . && git commit -qm "The dry store list"
```

On an old PHP, from that folder:

```bash
php shelf.php
```

On a current PHP the file does not run. PHP 8 does not treat `function StockList` as a constructor, so `new StockList(2026, 12, 13)` is three arguments to a constructor that takes none. `each()` and `create_function()` were removed in the same release. Fixing the constructor only gets you as far as the next refusal.

## What it shows

Use-by is the packed date plus `life` in whole days, counted on the calendar, not with a timestamp. A product is listed when that day is today or earlier. Due today is `0` days over. `A4-100` and `a4-100` are two products. Yeast and oats are still in date, so they are absent.

## Example

These lines are what the date functions in `shelf.php` produce for `stock.csv`. They were checked by stepping those functions. They were not printed by a PHP 4 interpreter: this machine has none, and current PHP rejects the file.

```text
sku,name,use_by,days_over
A4-100,Plain flour,11/12/2026,2
C1-7,Salt,13/12/2026,0
a4-100,Strong flour,01/12/2026,12
```

## Things to notice

- Salt is due on 13 December and is on the list.
- The two flours differ only by the case of the SKU.
- The first thing a current PHP does is refuse to start. The upgrade begins there, not at the dates.

## Try this

1. Run it on the PHP you have. Keep the error. That is the first line of `BEHAVIOUR.md`.
2. Write the rest of `BEHAVIOUR.md` from the class, before you change it. Name `each`, `create_function`, and `StockList`.
3. Build the replacement you named. Same CSV, same morning, the three lines above.
4. Build a second one from the list and diff it against the first.
5. Decide whether "due today" stays on the list. Change the test only after that decision.
6. Only then let the morning be the day the program is run, and watch the oats row.

## Questions

For discussion. There are no right answers.

- The constructor, `each`, and `create_function` are why it will not start. Are they behaviour, or just the century the file was written in?
- Salt is listed with `0` days over. Is a product you can still sell this morning a product to pull?
- If the agent rewrites it in idiomatic PHP 8 and the oats row appears, which did you lose: a rule, or a bug in the day count?

## Further reading

**Michael C. Feathers (2004). *Working Effectively with Legacy Code*. Prentice Hall.** Chapter 13, "I Need to Make a Change, but I Don't Know What Tests to Write". The three lines are the characterization test, and you cannot generate them by running the file on PHP 8. [The chapter.](https://www.oreilly.com/library/view/working-effectively-with/0131177052/ch13.html)

**PHP. *Migrating from PHP 7.4 to PHP 8.0*.** The removal of `each()`, `create_function()`, and PHP 4 constructors is in that guide. <https://www.php.net/manual/en/migration80.incompatible.php>
