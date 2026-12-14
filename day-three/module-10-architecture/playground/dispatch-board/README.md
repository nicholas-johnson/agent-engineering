# Dispatch board

> **Loading supervisor:** “A lorry sometimes has to wait for paperwork. I need to put its bay on hold without stopping everyone else. A held bay must never show as clear.”

**Extend · 30–45 minutes · Claude Code, Node.js 22.12+, npm and a desktop.** Make a small change you can inspect in one glance, then add a new state to a working Electron app.

## Run the existing board

From the module folder, [copy the project](../README.md#start-with-a-clean-project). The starter includes the HTML, CSS, both JavaScript files and the two npm manifests. `npm ci` downloads Electron.

```sh
node playground/start.mjs dispatch-board
cd ~/fenwick-labs/dispatch-board
npm ci
npm start
```

Click **Mark next bay clear** three times. Record the states and status after each click. Close the window and run `claude` in the same folder.

## Give Claude two separate changes

> Read the board. Explain what “next” means and show me which file controls the button colour. Don't edit yet.

Ask Claude to change only the button background to dark blue. Read the diff, run `npm start` and repeat the clicks. Commit just that change. Then give Claude the supervisor's request.

> Propose a plan before editing. How should hold, release and clear interact? Which files need to change? What must the status say when no lorry can move? Ask me about any missing rule.

Agree that only loading bays can go on hold. Release returns a bay to loading in its original position. Clear still takes the first eligible bay. Keep the single window and in-memory data. Ask Claude to save `PLAN.md`, implement it and run tests. Review the changes before relaunching.

## Check it yourself

1. With no holds, replay your original three clicks. The sequence must match.
2. Restart. Hold Bay 1, then clear the next bay. Bay 3 should clear. Bay 1 must still say **held**. Bay 2 was already clear.
3. Click clear again if possible. Nothing should change. The board must not claim all bays are clear.
4. Release Bay 1. It should be next. Clear it and check the final status.
5. Restart and hold both loading bays. Release Bay 3, then Bay 1. Which one is next?

<details>
<summary>Hint if the status and button disagree</summary>

Find the two places in `renderer.js` that decide which bay is next. Is “no eligible bay” still the same as “all clear”? Does either change require editing the Electron window setup?
</details>

## Try this

1. Display a reason for each hold.
2. Show the number of held bays alongside the status.
3. Make hold and release usable with the keyboard.
4. Add a fourth bay without changing any selection logic.
5. Let the supervisor undo the most recent clear. Decide what happens to later holds.

## Questions

For discussion. There are no right answers.

- Should releasing a hold restore the original position or join the back of the queue?
- What could the team misunderstand if colour were the only indication of a hold?
- Which part of the change needed the most review, and why?

## Further reading

**Electron. *BrowserWindow*.** <https://www.electronjs.org/docs/latest/api/browser-window> How this window is opened, including `contextIsolation`. The button does not need a deeper API than `loadFile`.
