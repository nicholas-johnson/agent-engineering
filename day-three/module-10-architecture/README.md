# Module 10 — Three Kinds of Change

> Fenwick Provisions, a made-up wholesaler, still runs payroll through **Overtime**, a VBScript payroll double-clicks every Friday. A small ASP.NET Core API sits beside it, and Ruth in payroll wants the same numbers in a window. An agent can do all three jobs. It cannot tell a requirement from an accident, so each job starts by writing the behaviour down in a form the next step can check: a behaviour doc and tests on the old script, a plan you accept before any code, or feature files copied into Jira and built side by side.

## Learning goals

- Set an agent's **context** so a port stays a port.
- Turn an old program into a **behaviour** document, then into tests that pass on the old script before anything moves.
- Take a loose request through **Plan mode**, and check the plan before the implementation.
- Split a small new app into **feature** files, make a Jira story that copies each one, and build the stories in separate chats.
- Choose what to write first from how much of the behaviour already exists.

## The core idea

The agent will change the code either way. Tests only protect what somebody wrote down first. When the code already exists, that writing is a photograph of today, taken before the move. When the behaviour is new, it is a plan you have accepted. When nothing exists, it is one file per feature, and the ticket is a copy of the file.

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
| `demo/02_endpoint.md` | A loose request, Plan mode, the plan checked, then the route, then tests |
| `demo/03_desktop.md` | A spec, three feature files, three Jira stories, a shell, then one chat per story |

A live run comes out different every time. The sheets say what to paste, and what to look for. They do not quote an agent's reply.

## 1. Upgrade the tool

**Demo:** `demo/01_upgrade.md`

Overtime is one script, one chat, and a replacement you name before you start. The three on the slide are a Python script, a .NET console on the current SDK, and a TypeScript program. The first prompt ends with "write nothing yet". The next chat reads `overtime.vbs` and writes `BEHAVIOUR.md`: every rule, the function it came from, the quirks you are keeping. You correct that document. Tests are written from it and run with **cscript**, green, before any new program exists. A failing test at that point is a wrong test.

Then, and only then, the move. The same tests run on the replacement. A red test is a rule that moved.

The failure to show, if the demo is too clean: a behaviour doc that missed the bank holidays, so the new tests never asked, or an agent that tidied the rounding and wrote the tests afterwards.

## 2. Add an endpoint

**Demo:** `demo/02_endpoint.md`

The business says "add a way to get a week's overtime." Plan mode writes `PLAN.md` and does not edit the project. You check four things: the week is a Monday, the date format is chosen (the tool and the API disagree today), the rules are the overtime program's rules, and the empty and bad-date cases are in the plan.

You accept that plan, then a new chat implements it. Tests come after, from the plan: a known week that matches `overtime.csv`, an empty week, a date that is not a Monday.

The failure to show: a diff that copied the rules into the endpoint. The tests pass because they were written against the copy. The check is the diff against `PLAN.md`.

## 3. A desktop app

**Demo:** `demo/03_desktop.md`

Week board is one WPF window on .NET 11. Plan mode turns `REQUEST.md` into `SPEC.md`, including the seam: a shell and three controls. Three feature files follow, each with **Done when** and **Not this feature**. Each file becomes a Jira story under one epic, description pasted, issue key written back into the file, branch named from the key.

The shell is built and merged first. Then one chat per story, in its own checkout. You merge. The last test opens the window on a known Monday, saves the CSV, and diffs it against the Friday file.

The failure to show: two chats both editing `MainWindow.xaml`. Each branch is green. Main does not compile.

## Summary

| Job | What already exists | What you write first | When the tests are written |
|-----|---------------------|----------------------|----------------------------|
| Upgrade | The Friday job | `BEHAVIOUR.md`, read by you | On the old script, before the move |
| Endpoint | The API, and the behaviour doc | `PLAN.md`, accepted by you | After the code, from that plan |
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
