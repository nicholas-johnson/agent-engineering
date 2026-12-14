# Night trunks

> **Night shift supervisor:** “We use this board to decide which depots to ring. We need to retire the old jQuery library. Please don't change who gets a call while you're doing it.”

**Upgrade · 20–40 minutes · Browser and Claude Code.** The old page runs offline. The target is another page you can open locally, with plain JavaScript and no framework.

## Start with the old page

From the module folder, [make a working copy](../README.md#start-with-a-clean-project) of `index.html`, `trunks.js`, `trunks.css` and `jquery-1.7.2.js`:

```sh
node playground/start.mjs late-runs
cd ~/fenwick-labs/late-runs
claude
```

Open the original `index.html` in one tab and the copy in another. Before asking Claude anything, write down the visible run numbers. Untick **Late only**. Record every minutes value, even the ones you would dispute.

## Give Claude the job

> The night supervisor wants the same board without jQuery. Read index.html and trunks.js. Which parts decide who gets a call? Which parts just display the page? Show me evidence for each. Don't edit anything yet.

Compare Claude's explanation with your observations. Ask for a `BEHAVIOUR.md` and a repeatable check that runs on the **old** page first. Agree whether the library version label still belongs on the replacement.

> Replace jQuery with browser APIs. Keep the rows, minutes and filter behaviour we recorded, including anything surprising. Run the same checks. Leave any change to the lateness rule for a separate decision.

## Check it yourself

1. Reload both tabs. Toggle the filter off, on and off. Compare the run IDs, order and minutes each time. Check that the new page no longer loads the library.
2. In the **copy**, change run 14's arrival to `08:15`, then `08:16`. Predict each result from the old code before refreshing.
3. Look at run 16. Explain the difference between preserving the board and reporting the elapsed time a driver would recognise.

<details>
<summary>Hint and independent checks — open after your first comparison</summary>

Trace `minutes()` and the condition inside `paint()`. The original should show runs 15 and 18 by default and all five when unticked. Exactly 15 minutes is hidden; 16 is shown. For run 16 the subtraction is `10 − 1430 = −1420`. The input has clocks but no dates. Is the arrival on the next day?

The old event binding uses `.live()`. Simply changing the library version doesn't replace that call.
</details>

## Try this

1. Add a row exactly at the cut-off to the automated checks.
2. Add a run that arrives five minutes early.
3. Ask the supervisor for a rule that distinguishes early arrivals from overnight journeys.
4. Apply that decision in a separate commit. Show which calls it changes.
5. Add a depot filter that works alongside **Late only**.

## Questions

For discussion. There are no right answers.

- If both pages agree, what have you proved about the supervisor's decisions?
- Which details of the old page are safe to remove without asking?
- Who should approve the first change to the call list?

## Further reading

**[jQuery 1.9 upgrade guide](https://jquery.com/upgrade-guide/1.9/).** Look up the event binding you found in the old page.

**Michael C. Feathers (2004). *Working Effectively with Legacy Code*. Prentice Hall.** [Chapter 13](https://www.oreilly.com/library/view/working-effectively-with/0131177052/ch13.html) explains why we record the old behaviour first.
