# Bench list

Build a new app. The only thing in this folder is the instruction.

A packing bench works one order at a time. The window shows the lines to pack, each with a quantity. Ticking a line records that it is in the box. A count says how many lines are still open. When the last line is ticked, the order is done. There is no stock system behind it, no barcode, and no second screen for a supervisor.

**Build it in:** Cursor. **Time:** an afternoon.

## Start in Plan mode

```bash
mkdir ~/bench-list && cd ~/bench-list && git init -q
```

`REQUEST.md`:

> One window for a packing bench. It shows one order: a list of lines, each with a name and a quantity. Ticking a line marks that quantity packed. The window says how many lines are still open. When none are open, it says the order is done. One order at a time. No barcodes, no stock system, no second screen.

Then:

> Read REQUEST.md. Write SPEC.md. One window, the features by name, and a list of what the app refuses. Plan only.

If the plan contains a barcode or a login, send it back.

## Then build

Feature files: show the lines, tick a line, the count of what is left. Shell first. One chat each, after the shell is merged.

The test: an order of three lines, tick two, the count is 1, tick the last, the window says the order is done.

## Watch for

- **A barcode**, offered as a help. The request refused it.
- **Quantity treated as a tick.** Packing 2 of a line that asks for 6 is not the same as ticking the line. The spec has to say which you are building. This brief is a tick per line.
- **The next order.** "One order at a time" is not "a database of every order". Loading a different list is a later feature. Leave it out until the test above is green.

## Try this

1. Put the order's number at the top of the window. The tick test still passes.
2. Untick a line. The count goes back up. The "order is done" line goes away.
3. Start a second order only by replacing the list, from a file the bench drops in. No browser of past orders.
4. Ask an agent to add barcodes anyway, in a fresh chat that has not read `SPEC.md`. Then open `SPEC.md` and undo whatever the spec refused.
5. Write the three features as Jira stories with the file pasted into the description, and build the count from its ticket alone.

## Questions

For discussion. There are no right answers.

- A line asks for 6 and the bench ticks it after packing 4. The app says the line is done. Is the app wrong, or is the bench?
- Who is allowed to untick a line: anyone at the bench, or only the person who ticked it?
- "One order at a time" keeps the app small. The first morning they use it, they will have a second order waiting. Do you build for that morning, or for the request you were given?
