# Module 10 — Three Kinds of Change

> Ruth runs payroll at Fenwick Provisions, a fictional wholesaler. Every Friday she double-clicks a script that turns a file of shifts into overtime pay. You'll use **Claude Code** to replace that script, make the figures available through the staff API and build a window where Ruth can check one week at a time. At each step you'll have a different answer to the same question: how will you know Claude got it right?

## Learning goals

- Set Claude Code's **context** with the project files, the business request and the limits on what can change.
- Write **characterisation tests** that record what an existing program does before you replace it.
- Use **Plan mode** to agree what an API should return before Claude implements it.
- Split a small app into **features** and try the first working version before adding the rest.
- Keep the rules in a **command-line program**, then give people a UI and the agent an **MCP** tool that both call it.
- Give Claude a reproducible example when a result is wrong, then check the fix yourself.

## The core idea

Open [the shifts file](data/overtime/shifts.csv). The first shift belongs to `A. Shah` and the last to `a. shah`. Should you combine their hours?

Claude can trace both names through the script. It can tell you whether the program combines them today. Only payroll can tell you whether it should. If you ask Claude to “tidy up the names”, you may have just authorised a change to someone's pay.

Before asking for code, decide **where the expected answer comes from**. For a replacement you can run the old program. For a new API route you have to agree what callers can expect. For a new app you can ask someone to do their job with it. You'll use all three checks on the same week of shifts.

## The data

| Path                                     | What it is                                                                                        |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------- |
| [Overtime](data/overtime/)               | A Windows script written in VBScript. It reads `shifts.csv` and writes `overtime.csv`.            |
| [Staff API](data/staff-api/)             | An ASP.NET Core application with one route, `GET /shifts`, and the same shifts as the Friday job. |
| [Week board](data/week-board/REQUEST.md) | Ruth's request for a desktop app. There is no code yet.                                           |

The company, people and shifts are invented for this exercise.

## Running the demos

For the complete sequence you'll need **Windows** with VBScript enabled, PowerShell, Git, Claude Code signed in, the .NET 11 SDK and a runtime for the replacement. The examples use Python. If you're on macOS or Linux, you can practise the same three kinds of change with [Night trunks](playground/late-runs/), [Visitor book](playground/visitor-book/) and [Mileage log](playground/mileage-log/).

Work through the projects in order. Each section links to a run sheet with the exact PowerShell setup. Start that setup in `day-03/module-10-architecture`. It copies one project outside the course repository and commits the starting files so you can review what changes.

Start a fresh Claude Code session for each project. Stay in that conversation while you work through the change. Keep a second terminal in the working copy so you can run the program yourself. The prompts below are starting points. Read Claude's answer before deciding what to ask next.

## 1. Upgrade the tool

**Demo:** [Set up Overtime and run the original](demo/01_upgrade.md)

Ruth wants to retire VBScript. She hasn't asked for a new payroll policy. Choose a Python script, a .NET console app or a TypeScript program. Name that choice before Claude starts work.

### Keep a result you trust

In the Overtime copy, run the original with an explicit output filename. This keeps your reference separate from the `overtime.csv` that the replacement will write.

```powershell
cscript.exe //nologo overtime.vbs shifts.csv friday.csv
Get-Content .\friday.csv
```

Start `claude` in that folder. Give it the job, the limits and a question it can answer by reading the project:

> Payroll runs overtime.vbs every Friday. We're replacing it with Python. Keep the CSV formats and optional file paths. Read the script and shifts.csv. What must stay the same? Show me where each rule comes from. Don't edit anything yet. Leave friday.csv untouched throughout.

Follow one answer back to [the script](data/overtime/overtime.vbs). `Calculate` uses the name as a dictionary key without changing its case. For this upgrade, keep the two records separate. If Ruth wants to merge them, agree that as a second change with its own test.

> Write BEHAVIOUR.md. For each rule give the function, an example and any decision you still need from me. Include the quirks we're keeping. Don't change the program.

Here's an example entry for a different rule. Check it against `IsDoubleTime` and `Calculate` yourself.

```markdown
### Sunday shifts

Sunday hours earn double time. They do not count towards
the 37.5 ordinary hours needed before time and a half starts.

Source: IsDoubleTime identifies Sundays. Calculate keeps
ordinary hours and double-time hours in separate totals.

Example: Give the program only A. Shah's four-hour shift on
Sunday 13 December. Expect four hours at rate 2 for the week
beginning Monday 7 December, even with no weekday shifts.
```

### Why test the old program first?

If Claude writes the replacement and then takes the expected figures from it, a mistake can appear on both sides of the test. A **characterisation test** records what the original actually does. Run it there first, while you still have an independent answer.

> Write tests from BEHAVIOUR.md. Run the actual VBScript with cscript on the full shifts file and on a separate file containing just the header and the Sunday shift. If a test fails, show me the input, expected result and actual result. Don't build the replacement yet.

Why isolate Sunday? Someone could accidentally make double time depend on working a full week. The full file includes enough weekday hours for that mistake to go unnoticed. The single shift exposes it.

If a test fails, check your reading of the rule, the input and the test before changing anything. Once you've reviewed the passing tests, commit them and the behaviour document.

> Now build overtime.py alongside the original. Preserve both the default filenames and the optional paths. Run the same tests on both programs. Show me the first difference without changing the expected values.

Run `python .\overtime.py` yourself, then `fc.exe /L .\friday.csv .\overtime.csv`. If the files match, use the [two-path check](demo/01_upgrade.md#6-show-the-solution) to run the replacement from another folder. Keep that command, `friday.csv` and `BEHAVIOUR.md`. The API needs all three for different reasons.

## 2. Add an endpoint

**Demo:** [Set up the staff API and call its existing route](demo/02_endpoint.md)

Ruth asks for “a way to get a week's overtime”. The calculation exists. The **endpoint**, the address a caller uses to request the figures, doesn't. Running the old script won't tell you whether a Tuesday means “the week containing this date” or “invalid request”. That's a decision for you and the people who will use the API.

Run `GET /shifts` and compare one date in the JSON with the same shift in the CSV. Start `claude --permission-mode plan` in the API copy. **Plan mode** lets you discuss an approach before allowing project edits. Paste the working Overtime command from the first project, identifying the input and output paths.

> Read Program.cs, shifts.csv and BEHAVIOUR.md. Ruth wants one week's overtime from the staff API. The Friday program already calculates pay. How would you add that without changing GET /shifts? Tell me what you need me to decide. Propose a plan before writing code.

### Agree what callers can rely on

Try a real request against the proposal. Can you tell, without asking Claude again, what the caller should get back? Here's a possible `PLAN.md` extract:

```markdown
GET /overtime?week=2026-12-07

- A week starts on Monday. Use yyyy-MM-dd in requests and JSON.
- Return 200 and rows with name, week, hours, rate and pay.
- No shifts that week: return 200 with [].
- Invalid date or a date other than Monday: return 400.
- Run Overtime on the API's shifts.csv. Give each request its own
  temporary output file, read the selected week and remove the file.
- Leave GET /shifts unchanged.
```

The command runs the calculation. `BEHAVIOUR.md` explains it. `friday.csv` is the reference for your tests. If Claude proposes serving that file directly, ask what would happen when next week's shifts arrive.

Once you're happy with the proposal, allow edits and continue:

> Save the agreement to PLAN.md. Implement the route and test a known week, an empty week, a Tuesday and an invalid date. Check GET /shifts still works. Show me where the API calls Overtime.

You can write these tests before or after the implementation. The important part is that the expected responses come from the agreement. Read the diff too. A second copy of the payroll rules could pass every test today and miss a holiday Ruth adds next year.

### Make the requests yourself

Restart `dotnet run --project StaffApi.csproj`. In your other terminal, compare the first response with just the matching rows from the original Friday file:

```powershell
Import-Csv .\friday.csv | Where-Object week -eq '07/12/2026'
curl.exe -i "http://127.0.0.1:5080/overtime?week=2026-12-07"
curl.exe -i "http://127.0.0.1:5080/overtime?week=2026-12-14"
curl.exe -i "http://127.0.0.1:5080/overtime?week=2026-12-08"
curl.exe -i "http://127.0.0.1:5080/overtime?week=invalid"
```

Check the figures as well as the status codes. The CSV's `07/12/2026` and the API's `2026-12-07` mean the same Monday. Leave the API running and keep the URL and a real response for the next project.

## 3. A desktop app

**Demo:** [Set up Week board and connect it to the running API](demo/03_desktop.md)

Read [Ruth's request](data/week-board/REQUEST.md). She wants to pick a week, check people's overtime, see the total and save a CSV. Which part could she try before the whole app is ready?

Start Claude Code in Plan mode in the Week board copy. Supply the URL, the response you just saw and the Friday CSV format. **WPF** is the .NET toolkit you'll use to build the Windows interface.

> Read REQUEST.md. Ruth needs one WPF window on .NET 11. The API owns the pay figures. What would you build first so Ruth can try it? Tell me what each part of the window needs from the others. Don't edit anything yet.

### Make each feature testable

The **shell** is the window that connects the controls. The picker gives it a Monday. The shell calls the API once and passes the same rows to the grid and to the control that totals pay and exports the CSV. If the grid and export fetched their own data, Ruth could save different figures from the ones she just checked.

After approval, ask Claude to save the overall design in `SPEC.md` and one short file per feature. Give each feature **acceptance criteria**: things you can observe to decide whether it works. For example, `features/show-the-rows.md` could say:

```markdown
# Show the rows

Why: Ruth checks each person's pay before sending the file.

Done when:

- Given rows from the shell, the grid shows name, week, hours,
  rate and pay for every row. Ruth cannot edit the figures.
- Given an empty list after a busy week, the previous rows
  disappear and the grid says "No overtime".

Not this feature: choosing the week, calculating pay or saving CSV.
```

You can now test the grid with a list of rows, even before the export exists. You can also test the whole journey as soon as the picker and grid work together.

> Build the shell, week picker and read-only grid against the running API. Add and run tests for those features. Give me the command to open the window, then stop so I can try it.

Choose 7 December, then 14 December. Check that the first week's rows disappear. Starting on the empty week alone wouldn't tell you whether the grid clears old data. Close the app before the next build.

> Add the total and CSV export. Sum the pay column from the rows on screen. Export only those rows in Friday's format. Test what happens to the total and export when I switch to an empty week.

### Do Ruth's job

Open the window, select 7 December and save `week.csv`. Use the [independent PowerShell check](demo/03_desktop.md#6-show-the-solution) to sum the original Friday rows for that Monday and compare them with the saved file. Check the sum against the screen. Comparing the export with the grid alone would miss a mistake shared by both.

## 4. A tool for the agent

**Demo:** [Connect Claude Code to the Overtime program](demo/04_tool.md)

Week board is for Ruth. Claude is a different caller. If you paste the payroll rules into the chat, Claude can answer one question and then drift the next time the rules change. Give it a **tool** that runs the program you have already tested.

Keep the three pieces apart:

| Piece                  | Who it is for                                     | What it is allowed to know                            |
| ---------------------- | ------------------------------------------------- | ----------------------------------------------------- |
| **CLI**, `overtime.py` | The Friday job, the tests, and every other caller | The pay rules                                         |
| **MCP server**         | The agent                                         | The tool's name, when to call it, and the date format |
| **UI**, Week board     | Ruth                                              | How to choose a week and read the rows                |

**MCP** is the protocol from Module 3. The server is a small adapter. It starts the CLI, reads the output and returns the requested week. It is not a second payroll program.

> Add an MCP server with one tool, overtime_for_week. It runs overtime.py and returns the rows for a Monday written as yyyy-mm-dd. The description must not include the rates, the 37.5 hours or the holidays. Do not change overtime.py.

After the tests pass, connect the server and start a fresh Claude Code session. Ask what A. Shah earned in the week of 7 December 2026, and require the tool. Compare the tool's rows with that week in `friday.csv`. Then search `server.py` for the rates. A correct tool has no payroll arithmetic in it.

## When Claude goes off course

If the window shows the wrong total, resist the urge to ask Claude to “fix the total”. You don't yet know where the error starts. Give it a way to reproduce the problem. For example, if the old total remains on screen:

> Select 7 December, then 14 December. The API returns an empty list for the second week. The grid clears, but the total still shows the first week's pay. Trace the update from the API response to both controls. Show me the first point where they disagree before editing anything.

Use the same approach when the problem is in the proposed change:

- **Claude misunderstood the requirement.** Give it one example that must change and another that must stay the same. Ask it to restate the rule before continuing.
- **It added a dependency or changed unrelated files.** Ask which acceptance criterion needs each change. Review `git status --short` and `git diff HEAD`. Open new, untracked files separately.
- **Its tests pass but your example fails.** Ask where the expected value came from. Replace any expectation calculated by the code under test with an independent example. Watch the test fail before asking for the fix.

After the fix, repeat the original steps yourself. Then rerun the wider tests to check what else changed.

## Summary

| Change                   | What you agree                                                         | How you check it                                                                  |
| ------------------------ | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Replace an existing tool | Which behaviours to preserve in `BEHAVIOUR.md`                         | Run the same tests on both programs and compare their files.                      |
| Extend an API            | What callers can rely on in `PLAN.md`                                  | Call the route, check the responses and inspect where the figures came from.      |
| Build an app             | The job in `SPEC.md` and the acceptance criteria for each feature      | Try each feature, then complete the user's task with real data.                   |
| Give the agent a tool    | The CLI owns the rules. The tool description says only when to call it | Ask a fresh session a pay question and compare the tool result with `friday.csv`. |

### Checklist for your next change

- [ ] Can I name the user, the change they need and one thing that must stay the same?
- [ ] Have I given Claude the relevant files and a concrete example?
- [ ] Which decisions have I made, and which has Claude assumed?
- [ ] Do I know the expected result independently of the new code?
- [ ] What's the smallest change I can run and review?
- [ ] Have I checked the diff, new files and tests for unrelated changes?
- [ ] Have I tried the original example and a case that could prove me wrong?
- [ ] Do the rules live in one program, with the UI and the agent calling it rather than copying it?

## Playground

The [seven Claude Code exercises](playground/README.md) cover three legacy upgrades, two extensions to working projects and two new builds. Try [Night trunks](playground/late-runs/) in a browser, add a route to the [Visitor book API](playground/visitor-book/) or build a [command-line mileage audit](playground/mileage-log/). Each starts from its own files and has checks you can run independently of Claude.

## Further reading and extensions

Choose a source from the [reading list](further-reading/README.md) and explain how it would change one decision you made. Then try the matching extension. For a team exercise, use the Week board feature files as tickets and build the controls in [separate Claude Code sessions](demo/03_desktop.md#debrief-how-could-a-team-split-this).

## Slides

From the course root:

```bash
pnpm slides:10
```
