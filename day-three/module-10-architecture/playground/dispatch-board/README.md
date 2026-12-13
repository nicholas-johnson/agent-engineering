# Dispatch board

A loading door, as a small Electron window. Three bays. A rust-coloured button that clears the first bay still marked loading.

The challenge is two changes, and no more until those two are done: the colour of the button, and one feature of what the button does. Electron 45.7.0, checked with `npm view electron version` on 13 December 2026.

**Needs:** Node.js. The first `npm install` downloads Electron.

Copy it out before you change it:

```bash
cp -R playground/dispatch-board ~/dispatch-board && cd ~/dispatch-board && git init -q && git add . && git commit -qm "The loading door"
npm install
npm start
```

From the module folder, the install and the start are the same, inside `playground/dispatch-board`.

## What it shows

Bay 1 and Bay 3 start as `loading`. Bay 2 starts as `clear`. The status line says `Next clear: Bay 1`. The button's background is `#b45309`, set in `styles.css`. The first click sets Bay 1 to `clear` and the status moves to Bay 3. The second click clears Bay 3, and the status says `All bays are clear`. A further click changes nothing.

The window is the feature. There is no menu, no second screen, and no save.

## Example

| Click | Bays | Status |
|-------|------|--------|
| Before any click | Bay 1 loading, Bay 2 clear, Bay 3 loading | Next clear: Bay 1 |
| First | Bay 1 clear, Bay 2 clear, Bay 3 loading | Next clear: Bay 3 |
| Second | all clear | All bays are clear |

## Things to notice

- The colour is one property in `styles.css`. The behaviour is the loop in `renderer.js`.
- "Next" means the first loading bay in the list, not the next bay along. Bay 2 is skipped because it is already clear.
- `main.js` only opens the window. A change to the button does not belong there.

## Try this

1. Change the button from `#b45309` to a colour you would actually put on a loading door. Leave the bays alone.
2. Change the feature: clicking a bay clears that bay, and the button goes away. The status still tells the truth.
3. Add a one-line note on a bay, edited in the window. Clearing a bay does not wipe the note.
4. Ask an agent, in Plan mode, to do item 2. Read the plan for files it does not need to touch.
5. Ask it again, this time with no plan, and "make the board more useful". Diff that against item 2.
6. Two chats at once: one for the colour, one for the note. They should not both edit `renderer.js`.

## Questions

For discussion. There are no right answers.

- The colour is a one-line change and the click is the product. Which of the two would you let an agent ship while you were in another file?
- "Next" skips Bay 2. If the door staff think "next" means Bay 2, whose meaning is the program allowed to keep?
- Item 5 tends to add a login, a database, or a second screen. What did you have to delete, and why was it the confident part?

## Further reading

**Electron. *BrowserWindow*.** <https://www.electronjs.org/docs/latest/api/browser-window> How this window is opened, including `contextIsolation`. The button does not need a deeper API than `loadFile`.
