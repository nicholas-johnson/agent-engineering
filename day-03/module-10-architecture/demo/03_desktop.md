# Claude Code live demo: build Week board

**Start with:** `REQUEST.md` and a running API. **Finish with:** Ruth's window open, a week selected and the exported CSV checked against the original. Build it in stages in one Claude Code session so the room can follow each decision.

Use Claude Code, Git and the .NET 11 SDK on **Windows**. Leave demo 2's API running. No Jira account or prepared application is needed.

## 1. Show the starting project

In PowerShell, from the module folder, show the request and call the API. Substitute the URL you agreed in demo 2 if it differs.

```powershell
if (Test-Path "$HOME\week-board") { throw "Use a fresh demo folder" }
Copy-Item .\data\week-board "$HOME\week-board" -Recurse
Set-Location "$HOME\week-board"
git init -b main
git add .
git commit -m "Ruth's request"
Get-Content .\REQUEST.md
curl.exe "http://127.0.0.1:5080/overtime?week=2026-12-07"
Get-Content "$HOME\overtime\friday.csv"
claude --permission-mode plan
```

## 2. Give Claude the brief

> Read REQUEST.md. That's the whole project so far. Ruth needs one WPF window on Windows, using .NET 11. The staff API is running. It owns the pay figures. What would you build first so Ruth can try it? What do you need to know about the API and the CSV? Let's agree the first step before you edit anything.

Paste the URL, the actual JSON response and the CSV header and rows you just showed. Explain how an empty week behaves. Ask the room which parts of Claude's proposal Ruth didn't request. Remove any login, database or second application window.

## 3. Agree on small steps

> Split the work into choosing a week, showing the rows, then totalling pay and exporting CSV. The window should load the data once and share the rows. What will each control receive and send? After approval, save SPEC.md and one short file per control under features/ with Why, Done when and Not this feature. Stop there so we can check them.

Review the plan, then allow edits in the same conversation. Read the grid's feature file out loud. Can you test it by giving it an empty list of rows? If the grid is calculating overtime, ask Claude to move that responsibility back to the API before going further.

## 4. Get a real week on screen

> Build the WPF shell targeting net11.0-windows. Implement the week picker and read-only grid first. Use the running API, not sample rows. Leave space for total and export. Add and run tests for the first two features, build the app and give me the exact dotnet run command. Stop so I can try it.

Run the command yourself in a second PowerShell window in `"$HOME\week-board"`. Select 7 December 2026. Compare the grid with the live response. Switch to 14 December, an empty week. If the previous rows remain, show Claude exactly which two selections reproduced it. Close the app before the next build.

## 5. Finish the job

> Implement the last feature. Sum pay from the displayed rows and export just those rows in the original Friday CSV format. When the week changes, don't leave stale rows or pay on screen. Add tests for the total, empty week and CSV formatting. Run all the tests and build the app again.

Use the same run command. Pick 7 December, read the total aloud and save the file as `week.csv` in the project folder. Open it so the room can see exactly what Ruth gets.

## 6. Show the solution

The original contains more than one week. In PowerShell, compare the header and the selected week's lines only. Calculate the expected total separately from that same reference.

```powershell
Set-Location "$HOME\week-board"
$friday = Get-Content "$HOME\overtime\friday.csv"
$expected = @($friday[0]) + @($friday | Where-Object { $_.Split(',')[1] -eq '07/12/2026' })
$expected | ConvertFrom-Csv | Measure-Object -Property pay -Sum
Get-Content .\week.csv
($expected -join "`n") -ceq ((Get-Content .\week.csv) -join "`n")
```

Compare the sum with the displayed total. The final comparison should be `True`. If not, give Claude the expected and actual lines: “Find where these first differ. Add a regression test, fix the export and rerun the tests.” Relaunch, save again and repeat the comparison. End by switching to an empty week to check the old total disappears.

## Debrief: how could a team split this?

Show the feature files Claude actually wrote. Each could become a Jira story without rewriting it. For a parallel build, commit a shell with the three control interfaces first. From that commit, run `claude --worktree picker`, `claude --worktree rows` and `claude --worktree export` in separate terminals. Give each session its feature file and `SPEC.md`. Review and merge the branches, then repeat the whole-window check. This is an alternative to the sequential build, not a prerequisite for showing the solution.
