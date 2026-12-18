# Mileage log: audit the van

> **Fleet coordinator:** “I check the van log before it goes to finance. Can I run a command every night that tells me which trips need a second look?”

**Build · 30–45 minutes · Claude Code and a command-line runtime.** No window this time. Your other user is a scheduled job. It needs to tell a clean log from one that needs attention without reading a sentence.

## Start with the driver's file

From the module folder, [make a working copy](../README.md#start-with-a-clean-project) of `REQUEST.md` and `trips.csv`:

```sh
node playground/start.mjs mileage-log
cd ~/fenwick-labs/mileage-log
claude --permission-mode plan
```

Read the brief. Work through `trips.csv` by hand. Mark the trips you would query and how many miles are in dispute. Keep that list to yourself.

## Give Claude the job

> Read REQUEST.md and trips.csv. I want a small command-line tool, not an app with a window. What decisions are missing for the person running it and for the nightly job? Propose a spec before writing anything.

Discuss the proposal, then supply the agreed contract:

- Take one input file path. Rows are in journey order. The first trip has no predecessor.
- Compare each start reading with the **previous trip's end**. Report a higher start as `gap`, a lower start as `overlap`. Report the later trip's ID and the positive difference. Skip exact matches.
- Write only CSV to standard output, with the header `trip,issue,miles` even for a clean log. Use the input order. Leave the file untouched.
- Return exit code `0` for clean and `1` for findings. Assume well-formed files for the first version.

After approving the plan and enabling edits:

> Save SPEC.md. Build a small command in JavaScript using Node's standard library. Start with one comparison and its tests. Then read the supplied file, print the report and set the exit code. Run the tests and show me the command.

Substitute your preferred language. Run the command yourself and compare its output to your paper list. Check the exit code immediately afterwards with `echo $?` in Bash or `$LASTEXITCODE` in PowerShell.

## Check it yourself

Keep the working copy separate. From a terminal in the **original module folder**, run the independent checker with the command for your tool, omitting the input filename. For example:

```sh
node playground/mileage-log/checks/check.mjs node "$HOME/fenwick-labs/mileage-log/audit.mjs"
```

The checker uses Node.js 22.12+. It tries the driver's log, [a clean log](checks/clean.csv) and [another van](checks/another-van.csv) using temporary input paths. It checks the exact report, exit status and whether the input changed. Without Node, run those three files by hand.

<details>
<summary>Expected findings — check after running your own tool</summary>

The original should flag `T03,gap,5` then `T04,overlap,2`. The clean file should give the header alone. The other van should flag `M10,gap,1`, `M2,overlap,2` and `M1,gap,4` in that order. If you see a different sequence, ask Claude what determines journey order.
</details>

## Try this

1. Try a single trip. What should the scheduled job see?
2. Agree an exit code for unreadable input and keep diagnostics out of the CSV.
3. Test a trip whose end is lower than its own start.
4. Add a van ID. Interleave two vans without comparing one van with the other.
5. Read a large log one line at a time. Check that the original reports still match.

## Questions

For discussion. There are no right answers.

- Does a gap prove anyone made a mistake?
- Why might a nightly job care about a change to a single header?
- Which assumptions about the log would you check before using it for payment?
