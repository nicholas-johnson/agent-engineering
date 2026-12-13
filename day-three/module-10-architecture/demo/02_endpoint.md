# Run sheet: add an endpoint

The live demo for section 2. Plan mode turns a loose request into `PLAN.md`. You check it, then the agent implements it. We write the tests afterwards in this demo, but they can come first. Either way, the approved plan defines what to test.

You need Cursor and the .NET 11 SDK. This project builds on macOS and Windows. Plan mode, checked on 12 December 2026: in the Agents window, Shift+Tab from the chat input until it says Plan. It can write the plan and must not edit the project until you accept. See <https://docs.grok.com/build/agents-window/agent/plan-mode>. By 2 December, Cursor had been renamed **Grok Build**. Check the mode picker against the app you have.

## Set up

```bash
cp -R data/staff-api ~/staff-api && cd ~/staff-api && git init -q && git add . && git commit -qm "GET /shifts"
```

Copy the behaviour doc from section 1 in beside it, so this chat can see the rules:

```bash
cp ~/overtime/BEHAVIOUR.md ~/staff-api/BEHAVIOUR.md
```

Keep the replacement from section 1 available alongside the API. You need its runtime, the command you checked with explicit file paths, and the original Friday `overtime.csv` for comparison. If starting here, prepare those first. The behaviour document alone cannot run the calculation.

Open `~/staff-api` in Cursor. Confirm `GET /shifts` is the only route, and that its JSON dates are `yyyy-MM-dd` while `shifts.csv` uses `dd/MM/yyyy`.

```bash
dotnet run
```

<http://127.0.0.1:5080/shifts>

## 1. The loose request, in Plan mode

Switch to **Plan**. Give the agent the replacement command from section 1, identifying the two file arguments. Paste:

> Add a way to get one week's overtime from the staff API. Plan only. Write PLAN.md in this folder. Do not change the application code. Look at GET /shifts and BEHAVIOUR.md. Explain how the API will run the Overtime program without copying the payroll rules.

Read `PLAN.md` out loud against the slide:

- A Monday identifies the week, for example `GET /overtime?week=2026-12-07`.
- The API uses `yyyy-MM-dd` for dates. The CSV uses `dd/MM/yyyy`. Each JSON row has `name`, `week`, `hours`, `rate` and `pay`.
- The API runs the same program as payroll. It passes the API's shifts file and a unique temporary output path, reads the requested week's rows and removes the temporary file. No second calculation.
- 400 for an invalid date or a non-Monday. 200 and an empty list when nobody worked. `GET /shifts` unchanged.

Edit the plan until that is what it says. If it has edited `Program.cs`, revert. The mode failed open.

## 2. Implement the plan you accepted

Switch back to **Agent**. New chat. Paste:

> Implement PLAN.md. If you need to change the plan, stop and say so. Do not copy the overtime rules into this project: take them from the Overtime program.

Read the diff, not the summary. A second `Calculate` method in `Program.cs` could agree with payroll today and miss next year's holiday change.

## 3. Tests from the plan

New chat. Give the agent the path to the original Friday file from section 1. Paste:

> Add tests for the cases in PLAN.md: one known week, an empty week, an invalid date and a Tuesday. For 2026-12-07, compare the JSON to just the rows where week is 07/12/2026 in the original overtime.csv. Compare dates as dates and amounts as numbers. Do not change the endpoint to suit a test.

Run them. If the known week disagrees, check the input files, week filter, date conversion and call to Overtime. A mismatch alone does not tell you which went wrong. Keep the API running and note the approved URL and response fields for the desktop demo.
