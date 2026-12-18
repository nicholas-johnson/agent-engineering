# Claude Code live demo: upgrade the tool

**Start with:** `data/overtime/`, the script and its shifts. **Finish with:** the replacement running beside the original, with both CSVs on screen. Stay in the same Claude Code session as you work through each decision.

Before the session, check Claude Code is signed in, Git is configured and **Windows** can run VBScript with `cscript.exe`. Check the machine accepts `7.5` as a decimal. You also need the runtime for the language you choose.

Pick the replacement out loud:

- a Python script
- a .NET console on the current SDK (**.NET 11.0.1** is the current release, 8 December 2026; **.NET 10** is the long-term release, to November 2028, checked 12 December 2026 at <https://dotnet.microsoft.com/en-us/download/dotnet>)
- a TypeScript program, run with Node

The prompts and commands use Python. If you choose another language, substitute its name and the command Claude gives you.

## 1. Show the starting project

From the module folder in PowerShell, use a fresh destination outside the course repository. Show `shifts.csv` and run the old program **before** Claude changes anything.

```powershell
if (Test-Path "$HOME\overtime") { throw "Use a fresh demo folder" }
Copy-Item .\data\overtime "$HOME\overtime" -Recurse
Set-Location "$HOME\overtime"
git init -b main
git add .
git commit -m "The Friday job"
Get-Content .\shifts.csv
cscript.exe //nologo overtime.vbs shifts.csv friday.csv
Get-Content .\friday.csv
claude
```

Keep `friday.csv` as an independent reference for all three demos. Use a second PowerShell window in `"$HOME\overtime"` to check files and run commands while Claude Code stays open.

## 2. Give Claude the context

> This folder is Overtime. Payroll double-clicks overtime.vbs every Friday: shifts.csv in, overtime.csv out. The replacement is a Python script. Keep the CSV formats and optional file paths. Leave the rules alone, including the quirks. Read the script and the shifts. What must stay the same? Show me the evidence. No edits yet. Leave friday.csv untouched throughout.

Ask the room whether the two spellings of Shah should be combined. Ask Claude to show how it knows what the script does. **You** decide whether to preserve it.

## 3. Agree what to preserve

> Write BEHAVIOUR.md. For each rule give the function in overtime.vbs and an example with numbers. Include "Quirks we are keeping" and "Out of scope". Do not change the program.

Read the actual document with the room. Presenter checks:

- A week is Monday to Sunday. Each shift is rounded to the nearest quarter hour first, halves away from zero. Pay is a different rounding: `Round` goes to even.
- Sunday, and 25 Dec 2026, 26 Dec 2026 and 1 Jan 2027, are double time, and those hours sit outside the 37.5.
- Other hours above 37.5 are time and a half. Pay is hours × rate × 15, rounded to two decimal places.
- Names are case-sensitive: `A. Shah` and `a. shah` are two people. `a. shah` has eight hours and no row in the output.
- Dates are day/month/year as written. Hours go through `CDbl`, so the decimal mark is the Windows one.

- The two optional arguments override the input and output paths. The API will use both.

If Claude missed something, point at the relevant function. For example: “Read `IsDoubleTime` again. Which dates besides Sundays matter? Correct the document only.” Once satisfied:

```powershell
git add BEHAVIOUR.md
git commit -m "What the Friday job does"
```

## 4. Watch Claude test the old script

> Write tests from BEHAVIOUR.md. Run overtime.vbs with cscript on shifts.csv. Also test a separate CSV containing just the header and A. Shah's Sunday shift. Pass explicit input and output paths for that case. If a test fails, show me the input, expected result and actual result. Do not change the script or add the replacement yet.

Run the tests yourself. If one fails, compare the input, test, document and script. Ask payroll about any suspected bug. Record the current behaviour for the port and agree any fix separately. Commit the passing tests before any new program exists.

Point out the command that actually ran `overtime.vbs`. If the tests only exercise a helper Claude wrote, ask it to run the real program.

## 5. Build the replacement

> Now build overtime.py alongside the original. Preserve the default filenames and optional input and output paths. Run the same tests against both programs. Show the first difference if any, without changing the expected values. Give me the command to run the replacement myself.

If a row differs, paste that row and its input back into the session: “Trace this difference through both programs. Which rule explains it? Fix the replacement and rerun both.” If everything matches, ask Claude to demonstrate the holiday case separately.

## 6. Show the solution

Run the replacement yourself in the second terminal. Show both the payroll run and the two-path command the API will need.

```powershell
python .\overtime.py
Get-Content .\overtime.csv
fc.exe /L .\friday.csv .\overtime.csv
Set-Location $HOME
python "$HOME\overtime\overtime.py" "$HOME\overtime\shifts.csv" "$HOME\overtime\check.csv"
fc.exe /L .\overtime\friday.csv .\overtime\check.csv
```

Only move on when both comparisons match. Keep `BEHAVIOUR.md`, `friday.csv` and the exact working command for the API demo.
