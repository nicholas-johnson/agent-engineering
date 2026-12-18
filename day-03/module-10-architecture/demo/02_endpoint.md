# Claude Code live demo: add an endpoint

**Start with:** the staff API and its one route, `GET /shifts`. **Finish with:** a live request for one week's overtime, checked against the original Friday file. Use one new Claude Code session for this project.

You need Claude Code, Git, the .NET 11 SDK and the working Overtime command from the first demo. These PowerShell commands continue on the same Windows machine.

## 1. Show the starting API

From the module folder in a new terminal, copy only the API and the two reference files from the first demo. The replacement program stays in its own folder.

```powershell
if (Test-Path "$HOME\staff-api") { throw "Use a fresh demo folder" }
Copy-Item .\data\staff-api "$HOME\staff-api" -Recurse
Set-Location "$HOME\staff-api"
Copy-Item "$HOME\overtime\BEHAVIOUR.md" .
Copy-Item "$HOME\overtime\friday.csv" .
git init -b main
git add .
git commit -m "GET /shifts and payroll references"
dotnet run --project StaffApi.csproj
```

In a second PowerShell terminal, show a date in the file and in the JSON. Print the absolute path to the replacement so you can paste it into Claude Code. Adjust that path if you chose a different runtime.

```powershell
Set-Location "$HOME\staff-api"
Get-Content .\shifts.csv
curl.exe -i http://127.0.0.1:5080/shifts
Resolve-Path "$HOME\overtime\overtime.py"
claude --permission-mode plan
```

Stop the original server with Ctrl+C in the first terminal so the build and tests can use it again.

## 2. Give Claude the project and the request

Paste the working command from demo 1 with the resolved path, identifying the two file arguments. Explain that `friday.csv` is the original output for comparison, never the data source for the route.

> Read Program.cs, shifts.csv and BEHAVIOUR.md. Ruth wants one week's overtime from the staff API. The Friday program already calculates pay. How would you add that without changing GET /shifts? Tell me what you need me to decide. Propose a plan before writing any code.

## 3. Work through the proposal

Let the room answer Claude's questions. If it makes assumptions, ask: “What happens if I give you a Tuesday? How do the two date formats meet? What if two requests arrive together?”

Check the proposal against these decisions before approving it:

- A Monday identifies the week, for example `GET /overtime?week=2026-12-07`.
- The API uses `yyyy-MM-dd` for dates. The CSV uses `dd/MM/yyyy`. Each JSON row has `name`, `week`, `hours`, `rate` and `pay`.
- The API runs the same program as payroll. It passes the API's shifts file and a unique temporary output path, reads the requested week's rows and removes the temporary file. No second calculation.
- 400 for an invalid date or a non-Monday. 200 and an empty list when nobody worked. `GET /shifts` unchanged.

If Claude proposes copying the calculation, ask it to revise the plan around the exact command you showed it. Review the revised proposal before allowing edits.

## 4. Build it in the same session

Plan mode is for discussion. Before accepting, ask Claude to make saving the agreement to `PLAN.md` its first implementation step. Approve the plan with edits enabled and keep the conversation. If Claude waits for direction:

> Save the agreed plan to PLAN.md. Implement that route and run the build. Keep the route thin: call the existing program, filter by week and return JSON. Show me the diff and the command to start the API. If the plan needs to change, stop and explain why.

Read the diff, not the summary. A second `Calculate` method in `Program.cs` could agree with payroll today and miss next year's holiday change.

## 5. Check the behaviour

> Add and run tests for the cases in PLAN.md: one known week, an empty week, an invalid date and a Tuesday. For 2026-12-07, compare the JSON to just the rows where week is 07/12/2026 in friday.csv. Compare dates as dates and amounts as numbers. Check GET /shifts still works. Do not change the expected figures to make a test pass.

## 6. Show the solution

Restart `dotnet run --project StaffApi.csproj` in the first terminal. In another PowerShell terminal, use the route you actually agreed:

```powershell
Set-Location "$HOME\staff-api"
Import-Csv .\friday.csv | Where-Object week -eq '07/12/2026'
curl.exe -i "http://127.0.0.1:5080/overtime?week=2026-12-07"
curl.exe -i "http://127.0.0.1:5080/overtime?week=2026-12-14"
curl.exe -i "http://127.0.0.1:5080/overtime?week=2026-12-08"
curl.exe -i "http://127.0.0.1:5080/overtime?week=invalid"
```

Show the room the rows, the empty list and the two bad requests. If a result differs, stop the server, give Claude the exact request and response, and ask it to trace the first mismatch against `PLAN.md`. Review the fix, rerun the tests, restart and repeat the request. Keep the working API running for Week board.
