# Run sheet: add an endpoint

The live demo for section 2. The request is one loose sentence. Plan mode writes `PLAN.md`. You check it, then the agent implements it, then tests are written from the plan.

You need Cursor and the .NET 11 SDK. This project builds on macOS and Windows. Plan mode, checked on 12 December 2026: in the Agents window, Shift+Tab from the chat input until it says Plan. It can write the plan and must not edit the project until you accept. See <https://docs.grok.com/build/agents-window/agent/plan-mode>. By 2 December, Cursor had been renamed **Grok Build**. Check the mode picker against the app you have.

## Set up

```bash
cp -R data/staff-api ~/staff-api && cd ~/staff-api && git init -q && git add . && git commit -qm "GET /shifts"
```

Copy the behaviour doc from section 1 in beside it, so this chat can see the rules:

```bash
cp ~/overtime/BEHAVIOUR.md ~/staff-api/BEHAVIOUR.md
```

If you are starting from this section, write that doc from `data/overtime` first and read it. An unread behaviour doc makes the plan check guesswork.

Open `~/staff-api` in Cursor. Confirm `GET /shifts` is the only route, and that its JSON dates are `yyyy-MM-dd` while `shifts.csv` uses `dd/MM/yyyy`.

```bash
dotnet run
```

<http://127.0.0.1:5080/shifts>

## 1. The loose request, in Plan mode

Switch to **Plan**. Paste:

> Add a way to get one week's overtime from the staff API. Plan only. Write PLAN.md in this folder. Do not change the project. Look at GET /shifts, and at BEHAVIOUR.md. Use those rules. Do not write a second copy of them.

Read `PLAN.md` out loud against the slide:

- The route, and a Monday as the week.
- Which date format, chosen on purpose.
- The rules come from the overtime program. They are not copied into the endpoint.
- 400 for a date that is not a Monday. 200 and an empty list when nobody worked. `GET /shifts` unchanged.

Edit the plan until that is what it says. If it has edited `Program.cs`, revert. The mode failed open.

## 2. Implement the plan you accepted

Switch back to **Agent**. New chat. Paste:

> Implement PLAN.md. If you need to change the plan, stop and say so. Do not copy the overtime rules into this project: take them from the Overtime program.

Point out the diff, not the summary. A second `Calculate` method in `Program.cs` is the failure on the next slide.

## 3. Tests from the plan

New chat. Paste:

> Add tests for the cases PLAN.md accepted: one known week, an empty week, and a date that is not a Monday. The known week must match overtime.csv from the Overtime program for shifts.csv. Do not change the endpoint to suit a test.

Run them. If the known week disagrees with the Friday file, the endpoint has its own rules. That is the finding. Fix the endpoint from `BEHAVIOUR.md`, and leave the test alone.
