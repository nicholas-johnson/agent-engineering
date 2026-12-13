# Run sheet: upgrade the tool

The live demo for section 1. Set the context, have the agent write `BEHAVIOUR.md` from the old script, pin that document with tests that run the script, then replace it and run the same tests.

You need Cursor, on a **Windows** machine, because the old tool is VBScript and `cscript` ships with Windows. It does not run on macOS. By 2 December, Cursor had been renamed **Grok Build**; Agent mode is still the mode that writes files. Check the shortcuts against the app you have.

Pick the replacement out loud before you open the chat. One of these, and no other:

- a Python script
- a .NET console on the current SDK (**.NET 11.0.1** is the current release, 8 December 2026; **.NET 10** is the long-term release, to November 2028, checked 12 December 2026 at <https://dotnet.microsoft.com/en-us/download/dotnet>)
- a TypeScript program, run with Node

The prompts below say Python. Swap that one sentence for the choice you made. The machine then also needs that runtime.

## Set up

Copy the tool out of the course repository and put it in git, so the room can see what each step changes.

```bash
cp -R data/overtime ~/overtime && cd ~/overtime && git init -q && git add . && git commit -qm "The Friday job"
```

Open `~/overtime` in Cursor. Open the agent panel (Cmd+I, or Ctrl+I on Windows). Choose **Agent** mode. Start a new chat.

`shifts.csv` is the Friday file. Worth knowing before the doc comes back, so you can mark it:

- A week is Monday to Sunday. Each day is rounded to the nearest quarter hour first, halves away from zero. Pay is a different rounding: `Round` goes to even.
- Sunday, and 25 Dec 2026, 26 Dec 2026 and 1 Jan 2027, are double time, and those hours sit outside the 37.5.
- Other hours above 37.5 are time and a half. Pay is hours × rate × 15, rounded to two decimal places.
- Names are case-sensitive: `A. Shah` and `a. shah` are two people. `a. shah` has eight hours and no row in the output.
- Dates are day/month/year as written. Hours go through `CDbl`, so the decimal mark is the Windows one.

## 1. Context, and then stop

Paste, with your replacement named in the third sentence:

> This folder is Overtime. Payroll double-clicks overtime.vbs every Friday: shifts.csv in, overtime.csv out. It is VBScript, run with cscript. Read only this project. The replacement is a Python script. Same columns, same numbers. Leave the rules alone, including the quirks. Write nothing yet. Tell me, in five lines, what you are about to do.

Point out:

- It should describe the move and stop. If it has already edited `overtime.vbs`, or added a new program, revert and say the last line again.
- Five lines. A plan of campaign here means it has started the wrong step.
- If it picked a different replacement from the one you named, say the sentence again.

## 2. The behaviour doc

New chat. Paste:

> Read the code and write BEHAVIOUR.md. Every rule in one sentence, the place in overtime.vbs it came from, and an example with numbers. Include "Quirks we are keeping" and "Out of scope". Do not change the program.

Read it against the list above. Correct anything it invented, and add anything it missed. The bank holidays, the two different roundings, and the case-sensitive names are the ones it skips. Commit:

```bash
git add BEHAVIOUR.md && git commit -qm "What the Friday job does"
```

## 3. Tests on the old script

New chat. Paste:

> Write tests from BEHAVIOUR.md and run them against overtime.vbs, with cscript, on shifts.csv. A failing test means the test is wrong: fix the test, not the script. Do not add the replacement yet.

Run the tests yourself. They go green on `cscript` before any new program exists. Commit them.

Point out: a test that never runs `overtime.vbs` on the CSV is not a photograph of Friday.

## 4. The move

New chat. Paste, again with the replacement you named:

> Replace overtime.vbs with a Python script. Keep BEHAVIOUR.md true. Do not change a rule to make a test pass. If a test fails, stop and show me the diff.

Run the same tests against the new program. A red test is a behaviour change. Show the diff and ask the room which rule moved.

Leave `overtime.vbs` in the folder until the tests are green on the new program, so the room can still run Friday's script.
