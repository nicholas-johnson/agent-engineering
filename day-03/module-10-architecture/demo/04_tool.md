# Claude Code live demo: a tool for the agent

**Start with:** the working Overtime command from the first demo. **Finish with:** a new Claude Code session answering a pay question by calling that command. The window and the API stay as they are. This session only adds a door for the agent.

You need Claude Code, Git, and the course environment, which already has the `mcp` package. Stay in the Overtime folder from demo 1. The CLI has to run on this machine. Checked against Claude Code's MCP documentation on 14 December 2026: <https://code.claude.com/docs/en/mcp>.

## 1. Show the program the tool must call

In PowerShell, from the Overtime folder, run the command you kept from demo 1. Then show the week the agent will be asked about.

```powershell
Set-Location "$HOME\overtime"
python .\overtime.py
Import-Csv .\friday.csv | Where-Object week -eq '07/12/2026'
```

Leave `overtime.py` unchanged for the rest of this demo. If you chose another language, use that command wherever the prompts say `python .\overtime.py`.

## 2. Ask for a thin tool

Start a new session in this folder:

```powershell
claude --permission-mode plan
```

> Read overtime.py and BEHAVIOUR.md. Add an MCP server, server.py, with one tool: overtime_for_week. It takes a Monday as yyyy-mm-dd, runs python overtime.py with the shifts file and a temporary output file, and returns the CSV rows for that week. The tool description says when to use it and the date format. It must not state the rates, the 37.5 hours, or the holidays. Do not change overtime.py. Propose the tool before writing it.

Reject a plan that copies `Calculate` into the server. The description is for the agent. The CLI remains the payroll program.

## 3. Build it, then connect it

Allow edits in the same conversation:

> Write server.py and a test that the tool's rows for 2026-12-07 match friday.csv. Run the test. Do not add the pay rules to the server to make it pass.

Read the diff. Search it for `37.5`, `1.5`, `IsDoubleTime` and the holiday dates. Any of those in `server.py` is the failure on the slide.

From the Overtime folder, register the server for anyone who uses this project. Point `--project` at the course repository, where `mcp` is installed:

```powershell
claude mcp add --scope project overtime -- uv run --project "C:\path\to\agent-engineering" python server.py
claude mcp list
```

Use the real path to the repository. `claude mcp list` should show the server connected. The project file is `.mcp.json`.

## 4. Show the agent using the tool

Quit and start a fresh session in the same folder, so it loads the server:

```powershell
claude
```

> What overtime did A. Shah earn in the week of 7 December 2026? Use the overtime tool. Do not calculate it yourself.

The answer should come from a tool call. Compare the rows with the `friday.csv` filter you ran in step 1. If Claude explains the rates without a tool call, stop it and point at the tool.

Finish by naming the three doors: Ruth's Friday command, Week board, and this tool. A new holiday is a change to `overtime.py` and its tests. It is not a change to the window or the tool description.
