# Module 10 — Three Kinds of Change

> Fenwick Provisions, a made-up wholesaler, still runs payroll through **Overtime**, a VBScript payroll double-clicks every Friday. A small ASP.NET Core API sits beside it, and Ruth in payroll wants the same numbers in a window. An agent can do all three jobs. It cannot tell a requirement from an accident, so each job starts by writing the behaviour down in a form the next step can check: a behaviour doc and tests on the old script, a plan you accept before any code, or feature files copied into Jira and built side by side.

## Learning goals

- Set an agent's **context** so a port stays a port.
- Turn an old program into a **behaviour** document, then into tests that pass on the old script before anything moves.
- Take a loose request through **Plan mode**, and check the plan before the implementation.
- Split a small new app into **feature** files, make a Jira story that copies each one, and build the stories in separate chats.
- Choose what to write first from how much of the behaviour already exists.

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

The demos are run sheets. Copy the folder out of this repository first, so the course files stay as they are.

The VBScript and the WPF app need **Windows**. The API builds wherever the .NET 11 SDK is installed. By 2 December 2026, Cursor had been renamed Grok Build. The run sheets say **Cursor**, which is the name on the slides. Check the mode names against the app in front of you.

| Sheet | Job |
|-------|-----|
| `demo/01_upgrade.md` | Context, `BEHAVIOUR.md`, tests on the VBScript, then the replacement you named |
| `demo/02_endpoint.md` | A loose request, an approved plan, a route that runs Overtime and tests of the agreed responses |
| `demo/03_desktop.md` | A spec, three feature files, three Jira stories, a shell, then one chat per story |

A live run comes out different every time. The sheets say what to paste, and what to look for. They do not quote an agent's reply.

## 1. Upgrade the tool

**Demo:** `demo/01_upgrade.md`

Choose a Python script, a .NET console app or a TypeScript program before starting the first chat. Ask the agent to describe the change without editing anything. In the next chat, have it write `BEHAVIOUR.md` from `overtime.vbs`: every rule, the function it came from and the quirks you are keeping. Check the document yourself. For example, `Calculate` keeps the hours for `A. Shah` and `a. shah` separate.

Write tests from the document and run the old script with **cscript**. Try the Sunday shift on its own: does it qualify for double time even without 37.5 ordinary hours? If a test fails, check the input, the test, the document and the script. Agree any bug fix separately with payroll. Commit the passing tests, then run them on the replacement. Keep both the default filenames and the optional input and output paths.

The failure to show, if the demo is too clean: a behaviour doc that missed the bank holidays, so the new tests never asked, or an agent that tidied the rounding and wrote the tests afterwards.

## 2. Add an endpoint

**Demo:** `demo/02_endpoint.md`

The business says "add a way to get a week's overtime." Review `PLAN.md` before changing the API. For example, `GET /overtime?week=2026-12-07` identifies a week by its Monday. Keep `yyyy-MM-dd` for API dates and `dd/MM/yyyy` for CSV dates. Agree the responses for an empty week, an invalid date and a non-Monday.

**One calculation, two callers.** Ruth runs Overtime with the default files. The API runs the same replacement program with its own shifts file and a temporary output path unique to the request. It reads the result, selects the requested week's rows, returns them as JSON and removes the temporary file. This works with any of the three replacement languages as long as its runtime is available.

The demo writes tests after implementation. They can also come first. Either way, use the agreed responses and compare a known week with just that week's rows in the original Friday file. Read the diff too. A second copy of the calculation might pass today's tests but miss next year's holiday change.

## 3. A desktop app

**Demo:** `demo/03_desktop.md`

Week board is one WPF window on .NET 11. Plan mode turns `REQUEST.md` into `SPEC.md`. The **shell** hosts three controls. The week picker tells the shell which Monday Ruth selected. The shell calls the API and gives the same rows to the grid and to the control that totals pay and exports the CSV. These agreed inputs and outputs let us build each control independently.

Write a feature file for each control with **Done when** and **Not this feature**. Copy each file into a Jira story under one epic. Record the issue key in the file and branch name. Merge the shell first, then start one chat per story in a separate checkout. Test each branch before merging. Finally, select a Monday in the window, save the CSV and compare the rows and total pay with **only that week** in the Friday file.

The failure to show: two chats both editing `MainWindow.xaml`. Each branch is green. Main does not compile.

## Summary

| Job | What already exists | What you write first | When the tests are written |
|-----|---------------------|----------------------|----------------------------|
| Upgrade | The Friday job | `BEHAVIOUR.md`, read by you | On the old script, before the move |
| Endpoint | The API and the replacement program | `PLAN.md`, accepted by you | From the plan, before or after implementation |
| Desktop app | A paragraph | `SPEC.md`, feature files, Jira copies | On each branch, then one test through the window |

## Slides

```bash
pnpm slides:10
```

## Playground

`playground/README.md`. A PHP 4.4 script, a classic ASP page and a jQuery 1.7 page to upgrade or replatform, a small Electron window whose button you change, and three briefs that contain only the instructions for a new app.

## Further reading

`further-reading/README.md`.

`app/` is an earlier live build, the invoice inbox, kept so that session still has a fallback.
