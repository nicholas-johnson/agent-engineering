# Run sheet: the desktop app

The live demo for section 3. A one-line request becomes a spec, three feature files, three Jira stories that say the same thing, a shell merged first, then one chat per story. A last test saves the CSV and diffs it against Friday's file.

You need Cursor, **Windows** (WPF does not run on macOS), the .NET 11 SDK, and a Jira project you can create issues in. If Jira is not to hand, create the three issues as Markdown files named `WB-12.md` and so on: the check is that the words match, and the room can see that without an account.

## Set up

```bash
cp -R data/week-board ~/week-board && cd ~/week-board && git init -q && git add . && git commit -qm "The request"
```

Open `~/week-board`. Plan mode, as in section 2.

If the session is short: do the spec, one feature file, and its Jira live. Talk the other two branches from the slide. Build the shell only if the room has Windows in front of them.

## 1. The spec

Plan mode. Paste:

> Read REQUEST.md. Write SPEC.md for a WPF app on net11.0, one window. Who it is for, what the window shows, and what it refuses. Name a shell and three controls: the week, the rows, the total and CSV. No login, no database, no second window. Plan only.

Read it. Cut anything Ruth did not ask for. Commit `SPEC.md`.

## 2. One file per feature

Agent mode. New chat. Paste:

> From SPEC.md, write three files in features/: pick-a-week.md, show-the-rows.md, total-and-csv.md. Each has Why, Done when, and Not this feature. Done when is something a test can fail. Do not write the app.

`show-the-rows.md` should look like the slide. If a file describes all three controls, split it.

## 3. The tickets

Create an epic, **Week board**. For each feature file, create a story:

- Summary: the heading.
- Description: the file, pasted.
- Put the issue key back at the top of the feature file.

Show one story beside its file. If a word differs, the file wins and the ticket gets pasted again. Branch names: `WB-14-show-the-rows`.

An agent can create the issues if Jira is connected. You still open both and read them. The agent creating them is not the check.

## 4. The shell, then the three chats

Agent mode, on `main`. Paste:

> Build only the shell from SPEC.md: an empty window that hosts the three controls, and the controls are empty. No week logic, no grid, no total. Target net11.0, WPF.

Merge that. Then one **new chat per story**, each in its own checkout of `main`:

> Build the feature in features/show-the-rows.md. The issue is WB-14. Leave the week picker and the total alone. Add tests for Done when, and run them.

Same prompt for the other two, with their own files and keys. You merge. If two branches both touched `MainWindow.xaml`, that is the break on the slide: the shell was not a seam.

## 5. The test through the window

On `main`, after the three are in:

> Add one test that opens the window on Monday 7 December 2026, reads the total, saves the CSV, and compares it to the Friday overtime.csv for the same shifts. Do not change the features to make it pass.

That CSV is the whole product. A green feature test never looked at it.
