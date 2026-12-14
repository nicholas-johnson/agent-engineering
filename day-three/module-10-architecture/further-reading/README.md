# Further reading

The exercise: pick one source, read the part named below, and write two or three sentences on which job it changes. Then do the matching extension.

The Microsoft documentation was checked on 12 December 2026, the Claude Code workflow documentation on 13 December 2026, and the MCP connection documentation on 14 December 2026. The characterization-test chapter title is from the 2004 edition.

## The upgrade

**Michael C. Feathers (2004). *Working Effectively with Legacy Code*. Prentice Hall.** <https://www.oreilly.com/library/view/working-effectively-with/0131177052/ch13.html>

Chapter 13, "I Need to Make a Change, but I Don't Know What Tests to Write", names the move in section 1: a **characterization test** records what the code does today, before you change it. Read that chapter. It is `demo/01_upgrade.md`, with the tests required to pass on the VBScript first.

**Microsoft. *Upgrade .NET apps*.** <https://learn.microsoft.com/en-us/dotnet/core/porting/>

What Microsoft currently recommends when the replacement you picked is the .NET console, including the note that .NET Upgrade Assistant is deprecated. Read the overview. A tool that rewrites first, and checks tests after, is the failure the run sheet is arranged to avoid.

## The endpoint

**Anthropic. *Claude Code: Common workflows*.** <https://code.claude.com/docs/en/common-workflows>

Look for `claude --permission-mode plan`. In `demo/02_endpoint.md`, discuss the proposal before allowing project edits. Saving `PLAN.md` in the repository is a step you ask Claude to take after approval. For the desktop extension, read "Run parallel sessions with worktrees" too.

## The desktop app

**Microsoft. *Windows Presentation Foundation*.** <https://learn.microsoft.com/en-us/dotnet/desktop/wpf/overview/>

WPF on modern .NET, which is the stack Week board uses, and the reason the demo needs Windows. Read the overview far enough to see what a window and a user control are. The seam in `SPEC.md` is those two things.

## The agent's tool

**Anthropic. *Connect Claude Code to tools via MCP*.** <https://code.claude.com/docs/en/mcp>

Read the section on adding a local stdio server. That is the connection in `demo/04_tool.md`. The server's job is to run the Overtime command. The page also explains `.mcp.json`, which is how you share that connection with the project rather than keeping it on one machine.

## Extensions

1. ★ An afternoon. Take a script you actually run, name what would replace it, and do only the first half of `demo/01_upgrade.md`: context, `BEHAVIOUR.md` you have corrected, tests green on the old script. Stop before the move.
2. ★★ A day. On an API you maintain, add one endpoint the way `demo/02_endpoint.md` does. Keep the plan, and the diff, and throw the work away if they disagree.
3. ★★ A day, on Windows. Build Week board for Fenwick from `data/week-board/REQUEST.md`, with the three branches in separate checkouts, and the final CSV diff against a real run of Overtime.
4. ★★ A day. Take a command-line program you rely on and add an MCP tool that only runs it, as in `demo/04_tool.md`. Ask a fresh session a question the program can answer. The tool's source must not contain the program's rules.
