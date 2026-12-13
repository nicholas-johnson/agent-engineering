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

Paste, naming your chosen replacement:

> This folder is Overtime. Payroll double-clicks overtime.vbs every Friday: shifts.csv in, overtime.csv out. It is VBScript, run with cscript. Read only this project. The replacement is a Python script. Keep the CSV formats and optional file paths. Leave the rules alone, including the quirks. Write nothing yet. Tell me what you plan to do.

Point out:

- It should describe the move and stop. If it has already edited `overtime.vbs`, or added a new program, revert and say the last line again.
- Check it describes a replacement, not a redesign.
- If it picked a different replacement from the one you named, say the sentence again.

## 2. The behaviour doc

New chat. Paste:

> Read the code and write BEHAVIOUR.md. Every rule in one sentence, the place in overtime.vbs it came from, and an example with numbers. Include "Quirks we are keeping" and "Out of scope". Do not change the program.

Read it against the list above. Correct anything it invented, and add anything it missed. Look for the special dates, the two different roundings and the case-sensitive names. Check the optional arguments too: the first overrides the input path, the second the output path. We will use both in the API. Commit:

```bash
git add BEHAVIOUR.md && git commit -qm "What the Friday job does"
```

## 3. Tests on the old script

New chat. Paste:

> Write tests from BEHAVIOUR.md. Run overtime.vbs with cscript on shifts.csv. Also test a separate CSV containing just the header and A. Shah's Sunday shift. Pass explicit input and output paths for that case. If a test fails, show me the input, expected result and actual result. Do not change the script or add the replacement yet.

Run the tests yourself. If one fails, compare the input, test, document and script. Ask payroll about any suspected bug. Record the current behaviour for the port and agree any fix separately. Commit the passing tests before any new program exists.

Point out: a test that never runs `overtime.vbs` on the CSV is not a photograph of Friday.

## 4. The move

New chat. Paste, again with the replacement you named:

> Replace overtime.vbs with a Python script. Keep the original for comparison. Preserve the default filenames and optional input and output paths. Keep BEHAVIOUR.md true. Do not change a rule to make a test pass. If a test fails, stop and show me the diff.

Run the same tests against the new program. A red test is a behaviour change. Show the diff and ask the room which rule moved.

Keep the original Friday output for the next two demos. Run `cscript //nologo overtime.vbs shifts.csv overtime.csv` in the Overtime folder. Note the replacement command with **absolute paths** to the program, input and output. Check that it works from another folder, writing to a separate output file.
