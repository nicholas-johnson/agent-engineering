# Run sheet: the desktop app

The live demo for section 3. A one-line request becomes a spec, three feature files, three Jira stories that say the same thing, a shell merged first, then one chat per story. A last test saves the CSV and diffs it against Friday's file.

You need Cursor, **Windows** (WPF does not run on macOS), the .NET 11 SDK, and a Jira project you can create issues in. If Jira is not to hand, create the three issues as Markdown files named `WB-12.md` and so on: the check is that the words match, and the room can see that without an account.

## Set up

```bash
cp -R data/week-board ~/week-board && cd ~/week-board && git init -q && git add . && git commit -qm "The request"
```

Open `~/week-board`. Use Plan mode, as in section 2. Give the agent the URL, date format and response fields agreed in `PLAN.md`. For the final test, have the API running and the original Friday CSV from section 1 to hand.

If the session is short: do the spec, one feature file, and its Jira live. Talk the other two branches from the slide. Build the shell only if the room has Windows in front of them.

## 1. The spec

Plan mode. Paste:

> Read REQUEST.md. Draft SPEC.md for a WPF app on .NET 11. Describe who uses it and what it shows. One window, no login or database. The shell hosts three controls. The picker sends a Monday to the shell. The shell calls the API and passes the same rows to the grid and the total-and-export control. That control sums pay and exports only those rows in the Friday CSV format. Specify what each control receives and sends. Plan only.

Read it. Cut anything Ruth did not ask for. Commit `SPEC.md`.

## 2. One file per feature

Agent mode. New chat. Paste:

> From SPEC.md, write three files in features/: pick-a-week.md, show-the-rows.md, total-and-csv.md. Each has Why, Done when, and Not this feature. Done when is something a test can fail. Do not write the app.

`show-the-rows.md` should look like the slide. The grid gets rows, not a date to look up. It can be tested with a list of rows or an empty list before the other controls exist.

## 3. The tickets

Create an epic, **Week board**. For each feature file, create a story:

- Summary: the heading.
- Description: the file, pasted.
- Put the issue key back at the top of the feature file.

Show one story beside its file. If a word differs, the file wins and the ticket gets pasted again. Branch names: `WB-14-show-the-rows`.

An agent can create the issues if Jira is connected. You still open both and read them. The agent creating them is not the check.

## 4. The shell, then the three chats

Agent mode, on `main`. Paste:

> Build the WPF shell from SPEC.md on net11.0-windows. Host three empty controls. Wire the picker's Monday event to the API call and pass the resulting rows to both other controls. Leave the picker UI, grid, total and CSV export for the feature branches.

Merge the shell and feature files into `main`. Create one branch per story from that commit, each checked out in its own folder. Start a **new chat per story** in its folder:

> Build the feature in features/show-the-rows.md. The issue is WB-14. Leave the week picker and the total alone. Add tests for Done when, and run them.

Same prompt for the other two, with their own files and keys. You merge. If two branches both touched `MainWindow.xaml`, that is the break on the slide: the shell was not a seam.

## 5. The test through the window

On `main`, after the three are in, supply the path to the original Friday CSV:

> Add one test that filters the original Friday overtime.csv to week = 07/12/2026. Open the window and select Monday 7 December 2026. Check the grid against those rows and the displayed total against their sum of pay. Save the CSV. Check the header and all exported rows against the filtered Friday file, including date and pay formatting. Do not change the features to make it pass.

The Friday file also includes a different week. This test checks that the picker, grid and export agree on which week Ruth selected.
