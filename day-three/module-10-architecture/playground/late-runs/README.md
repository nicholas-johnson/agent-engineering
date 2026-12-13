# Night trunks

The late trunks, as an intranet page from 2012. **jQuery 1.7.2**, dated Wed Mar 21 2012 in the file itself. The page uses `.live()` and `$.browser`. Both were removed from jQuery years ago. The HTML is the HTML 4 loose doctype, with an IE conditional comment.

Open `index.html`. "Late only" is ticked. The table hides every run that is not more than 15 minutes late. A run promised at 23:50 that arrives at 00:10 is not late: both clocks are minutes after midnight, and 00:10 is a small number.

**Needs:** a browser. jQuery is in the folder, so the page does not fetch it. Current jQuery will not run this page unchanged.

Pick the replacement before you open a chat, and name it. One of these, and none of them is a newer jQuery:

- a page that does not use jQuery
- a Python script that prints the two late rows
- a .NET page

The same two runs stay on the screen until you decide otherwise.

Copy it out before an agent edits it:

```bash
cp -R playground/late-runs ~/late-runs && cd ~/late-runs && git init -q && git add . && git commit -qm "The night trunks"
```

Then open `index.html`.

## What it shows

Minutes late are arrived minus promised. The cut-off is `> 15`. Fifteen is on time. Sixteen is late. Unticking "Late only" shows all five runs and their minutes, including the negative number on the midnight run. The line under the title reports `jQuery 1.7.2` and that the browser flag is not MSIE. That flag is `$.browser`, which current jQuery does not have.

## Example

With "Late only" ticked, the table shows:

| Run | Depot | Promised | Arrived | Minutes |
|-----|-------|----------|---------|---------|
| 15 | North | 08:00 | 08:16 | 16 |
| 18 | East | 07:00 | 07:30 | 30 |

Run 14 is 10 minutes, run 17 is on time, and run 16 crosses midnight. Those three are in the HTML and not on the screen.

## Things to notice

- The library in the folder is the behaviour. Replacing the script tag with a current jQuery breaks the tick box, because `.live` is gone, before it breaks the arithmetic.
- `$.browser.msie` is how this page thought it knew it was in Internet Explorer.
- "Next" is not a concept here. The page only hides rows.

## Try this

1. Untick "Late only" and read run 16's minutes. Write that number into `BEHAVIOUR.md` before you change the script.
2. Build the replacement you named. The two rows stay, and so does run 16's minutes.
3. Once, load a current jQuery instead of `jquery-1.7.2.js` and keep the error. That is the upgrade that stays on jQuery.
4. Decide whether run 16 is late. If you change the rule, say so where the 15 lives.
5. Ask an agent to "modernise the page" without naming a replacement. Look for a framework you did not ask for.
6. Build a second one from the list and diff who is on the screen.

## Questions

For discussion. There are no right answers.

- `.live` and `$.browser` are why a new jQuery will not boot the page. Is that the legacy, or is the legacy the midnight run?
- Run 16 has been hidden for as long as "Late only" has been ticked by default. Who has been relying on not seeing it?
- The HTML still contains the three hidden runs. If the upgrade prints only the two visible ones into a new file, what did you throw away?

## Further reading

**jQuery 1.7.2**, in this folder. The header is the date. `.live()` and `jQuery.browser` were removed in jQuery 1.9 (January 2013): <https://jquery.com/upgrade-guide/1.9/#live-removed>

**Michael C. Feathers (2004). *Working Effectively with Legacy Code*. Prentice Hall.** Chapter 13. The two visible rows, and run 16's hidden minutes, are the characterization. [The chapter.](https://www.oreilly.com/library/view/working-effectively-with/0131177052/ch13.html)
