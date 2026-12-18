# Bench list

> **Packing bench:** “When I come back from a break, I want to see what's still waiting to go in the box. I also need to undo a tick if I make a mistake.”

**Build · 45–60 minutes · Claude Code and a UI toolkit of your choice.** Start with a real order and a paragraph, not a finished application. A local browser page with a file picker is enough.

## Start with a paper order

From the module folder, [make a working copy](../README.md#start-with-a-clean-project) of `REQUEST.md` and `order.csv`:

```sh
node playground/start.mjs bench-list
cd ~/fenwick-labs/bench-list
claude --permission-mode plan
```

Read the request. Cross off the first line on paper. How many lines remain? How many items? Decide which number the packer needs.

## Give Claude the brief

> Read REQUEST.md and order.csv. We're building one window for a packer, starting from scratch. Walk me through packing this order. What should I decide before you write code? Suggest the smallest thing I could try at the bench.

Agree the toolkit, how the file is loaded and what happens after a mistake. Ask Claude to save `SPEC.md` once edits are allowed. Describe separate checks for loading the order, ticking and undoing a line, and showing progress.

> Build just enough to load order.csv and display it. Show the line number, product and quantity in file order. Give me the run command and stop so I can check it.

Open the window. Compare every line to the file. Once that works, ask Claude to add ticking, undo, the remaining count and completion message. Ask it to test the transitions, then run the app yourself.

## Check it yourself

1. Tick line 30 before line 10. Only 30 should be ticked. Two lines remain.
2. Tick 20, then 10. Watch the count reach zero and the completion message appear.
3. Untick 20. One line remains and the completion message disappears.
4. Close and reopen the app with [a different order](checks/second-order.csv). Load it with the picker or use it as `order.csv` in the copy. Check the displayed order, then tick just line 17. Three lines must remain.

If the result differs, give Claude the exact order and clicks. Ask for a test that fails before the fix and passes afterwards. Replay **both** orders.

<details>
<summary>Hint if a tick changes more than one line</summary>

What identifies a line? Product names can repeat. On the second order, even the combination of product and quantity repeats.
</details>

## Try this

1. Make every action possible with the keyboard.
2. Add an option to show only open lines. Can the packer still undo a tick?
3. Agree what should happen for a file containing only a header.
4. Warn before loading another order while one is unfinished.
5. Ask how partial quantities would change the spec. Rewrite the checks before building that change.

## Questions

For discussion. There are no right answers.

- A line asks for 6 and the bench ticks it after packing 4. The app says the line is done. Is the app wrong, or is the bench?
- Who is allowed to untick a line: anyone at the bench, or only the person who ticked it?
- "One order at a time" keeps the app small. The first morning they use it, they will have a second order waiting. Do you build for that morning, or for the request you were given?
