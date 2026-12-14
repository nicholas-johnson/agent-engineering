# Module 10 — Three Kinds of Change

> Three live builds in **Claude Code**. Ruth runs payroll at Fenwick Provisions, a fictional wholesaler. Start with her Friday script, replace it without changing anyone's pay, add a route to the staff API and build a window she can use. Each time, give Claude the starting project, explain what matters to Ruth and work through the changes until you can show her the result.

## Learning goals

- Set Claude Code's **context** with the project files, the business request and the limits on what can change.
- Turn an old program into a **behaviour** document, then into tests that pass on the old script before anything moves.
- Take a loose request through **Plan mode**, and check the plan before the implementation.
- Split a small app into **features** and try the first working version before adding the rest.
- Give Claude a reproducible example when a result is wrong, then check the fix yourself.

## The core idea

How do you tell an agent what “done” means? For a replacement, check the existing behaviour before you change the code. For a new endpoint, agree what callers can expect. For a new application, describe each feature and how the parts work together. In each case, use that agreement to decide what to test.

## The data

| Path | What it is |
|------|------------|
| `data/overtime/` | The Friday job. VBScript, run with `cscript`. `shifts.csv` in, `overtime.csv` out. The rules are in `overtime.vbs` |
| `data/staff-api/` | The staff API, already on .NET 11. `GET /shifts` only. JSON dates are `yyyy-MM-dd`; the CSV is `dd/MM/yyyy` |
| `data/week-board/REQUEST.md` | The one-paragraph request for Ruth's window |

All of it is made up for the session. .NET 11.0.1 is the current release and .NET 10 is the long-term support release, checked on 12 December 2026 at <https://dotnet.microsoft.com/en-us/download/dotnet>.

## Running the demos

Run the sheets in order. Each starts with a fresh copy of one `data/` folder outside this repository. Start a new Claude Code session for each project and keep that conversation going as you inspect the files, make decisions, run the change and correct it. The worked examples on the slides come **after** the live build.

For the complete sequence use **Windows** with VBScript enabled, PowerShell, Git, Claude Code signed in, the .NET 11 SDK and the runtime for the replacement. The API alone is cross-platform. Start each sheet's setup in the module folder. Use separate terminals for Claude Code and for running the project. Leave the API running for the last demo.

| Run sheet | Starting point | Show the room |
|-----------|----------------|---------------|
| [Upgrade](demo/01_upgrade.md) | `overtime.vbs` and `shifts.csv` | Run both programs and compare their CSVs |
| [Endpoint](demo/02_endpoint.md) | `GET /shifts` and the working replacement | Call the new route for a real week, an empty week and bad dates |
| [Week board](demo/03_desktop.md) | Ruth's paragraph and the live API | Pick a week, check the total and open the exported CSV |

The prompts are starting points. Use Claude's actual answer to decide what to ask next. In **Plan mode** (`claude --permission-mode plan`), work through the proposal first. Ask Claude to save the agreed project document once you allow edits.

## 1. Upgrade the tool

**Demo:** `demo/01_upgrade.md`

Run the original and keep the output as `friday.csv`. Choose a Python script, a .NET console app or a TypeScript program. Run `claude` in the project folder. Ask Claude to describe the existing behaviour without editing anything. Then have it write `BEHAVIOUR.md` from `overtime.vbs`: every rule, the function it came from and the quirks you are keeping. Check the document yourself. For example, `Calculate` keeps the hours for `A. Shah` and `a. shah` separate.

Write tests from the document and run the old script with **cscript**. Try the Sunday shift on its own: does it qualify for double time even without 37.5 ordinary hours? If a test fails, check the input, the test, the document and the script. Agree any bug fix separately with payroll. Commit the passing tests, then run them on the replacement. Keep both the default filenames and the optional input and output paths.

Run the replacement yourself and compare its output with `friday.csv`. If the files match, try the holiday shift separately. If they differ, give Claude the input and the two conflicting rows, then repeat the comparison after the fix.

## 2. Add an endpoint

**Demo:** `demo/02_endpoint.md`

Show `GET /shifts` running. Give Claude the Overtime command and the business request: "add a way to get a week's overtime." Review the proposal and have Claude save the agreement as `PLAN.md` before changing the API. For example, `GET /overtime?week=2026-12-07` identifies a week by its Monday. Keep `yyyy-MM-dd` for API dates and `dd/MM/yyyy` for CSV dates. Agree the responses for an empty week, an invalid date and a non-Monday.

**One calculation, two callers.** Ruth runs Overtime with the default files. The API runs the same replacement program with its own shifts file and a temporary output path unique to the request. It reads the result, selects the requested week's rows, returns them as JSON and removes the temporary file. This works with any of the three replacement languages as long as its runtime is available.

The demo writes tests after implementation. They can also come first. Either way, use the agreed responses and compare a known week with just that week's rows in the original Friday file. Read the diff too. A second copy of the calculation might pass today's tests but miss next year's holiday change.

## 3. A desktop app

**Demo:** `demo/03_desktop.md`

Start with `REQUEST.md`. Give Claude the live URL, a real response and the Friday file format. Agree a specification in Plan mode, then have Claude save `SPEC.md` and a file per feature. The **shell** hosts three controls. The week picker tells the shell which Monday Ruth selected. The shell calls the API and gives the same rows to the grid and to the control that totals pay and exports the CSV.

First get a real week on screen. Try an empty week while the app is still small. Then add the total and export. Select a Monday, save the CSV and compare the rows and total pay with **only that week** in the Friday file.

For a team, the feature files can double as Jira stories. Once the shell is committed, separate Claude Code sessions can work on the controls in separate Git worktrees. That is an option for parallel development, not a requirement for the live build.

## Summary

| Job | What already exists | What you write first | When the tests are written |
|-----|---------------------|----------------------|----------------------------|
| Upgrade | The Friday job | `BEHAVIOUR.md`, read by you | On the old script, before the move |
| Endpoint | The API and the replacement program | `PLAN.md`, accepted by you | From the plan, before or after implementation |
| Desktop app | A paragraph and a running API | `SPEC.md` and feature files | As each feature works, then check the whole window |

## Slides

```bash
pnpm slides:10
```

## Playground

The [seven Claude Code exercises](playground/README.md) cover three legacy upgrades, two extensions to working projects and two new builds. Try [Night trunks](playground/late-runs/) in a browser, add a route to the [Visitor book API](playground/visitor-book/) or build a [command-line mileage audit](playground/mileage-log/). Each starts from its own files and has checks you can run independently of Claude.

## Further reading

`further-reading/README.md`.

`app/` contains an older invoice inbox example. It isn't used in these demos.
