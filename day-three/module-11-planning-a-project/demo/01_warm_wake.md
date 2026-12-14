# Run sheet: Warm Wake with Claude Code

Use one copy of Dormouse across both workshops. Each **Demo** slide has the prompt. Show the technique, leave **Your turn** on screen while people work, then ask for one result and one question. The answers here are for the presenter. Let the room make a prediction first.

If time is short, take the interview, investigation and plan in Module 11, then the failing test, fix and review in Module 12. Bring up the other slides when someone hits the problem.

## Set up

Start with the original [Module 7 project](../../../day-two/module-07-ai-assisted-development/data/project/), not a copy already fixed in class. Keep [the support ticket](../../../day-two/module-07-ai-assisted-development/data/tickets/DOR-234.md) open separately. Anyone without suitable code can follow along on a copy.

From the course root in a terminal on macOS or Linux:

```bash
workshop=$(mktemp -d)
cp -R day-two/module-07-ai-assisted-development/data/project "$workshop/dormouse-demo"
cd "$workshop/dormouse-demo"
git init -q
printf '\n__pycache__/\n.venv/\n' >> .gitignore
git add .
git commit -qm "Warm Wake before the fix"
uv venv
source .venv/bin/activate
pwd
claude
```

Open a second terminal in the directory printed by `pwd` and run `source .venv/bin/activate` there too. Dormouse uses only the standard library. In Claude Code select **Plan mode** with Shift+Tab. Keep the first session for the handover exercise.

## Part 1 — Working with Claude Code

1. **Interview me.** Start with the symptom only. Answer as support when asked: Flat 3B heats at 05:30 for a 07:00 period. It needs just 24 minutes. The larger house needs all 90 minutes. Ask the room: *Would a 30-minute limit solve either case?* It would still start the flat six minutes too early and the house an hour too late.
2. **Follow one input.** Open the cited code. `dormouse/__main__.py` passes the heat-ups to `learned_rate`, then passes its result to `heating_start`. In `tests/test_warm_wake.py` the tests supply rates directly. Ask: *Which calculation have we skipped?*
3. **Test an explanation.** Run the commands below yourself. The suite passes, but the customer is right. Ask for the units on each side of the call. Flat 3B gained 7.5 degrees in 90 minutes. That's 5 degrees **per hour**. `learned_rate` returns degrees **per minute**. The resulting heating time hits the 90-minute limit.

   ```bash
   python -m unittest
   python -m dormouse homes/flat-3b.json
   python -m dormouse homes/house-14.json
   ```

4. **Challenge the plan.** Ask about a home without history. Its default is already 3 degrees per hour. Converting every rate in the caller would change that too. Leave the limit, settings and default alone. Don't approve implementation yet.
5. **Start a fresh session.** Get the handover, check it and paste it into a new Plan mode session in the same folder. Compare the first step it proposes with the one you agreed. Keep this session for Module 12.

### Short handover if joining halfway

> Warm Wake starts Flat 3B at 05:30 instead of 06:36. Keep 14 Mill Lane at 05:00. The learned rate is per minute but the caller expects degrees per hour. The no-history default is already per hour. Keep the 90-minute limit. Start with a failing rate test. Wait before changing the application.

## Part 2 — Getting Better Results

1. **Ask for the test only.** Leave Plan mode and review the proposed edits. Check the test calls `learned_rate([(2.5, 30)])` and expects `5`. Run `python -m unittest tests.test_warm_wake`. An import error doesn't demonstrate the bug. Look for `0.08333333333333333` instead of `5`.
2. **Make one change.** Keep the test. Run the focused check and the three commands from part 1. Look for 06:36 and 05:00. Check the fallback too: `python -c "from dormouse.warm_wake import learned_rate; print(learned_rate([]))"` should still print `3`. If the result differs, use it for the next discussion.
3. **Get a second opinion.** Open a fresh Plan mode session with the ticket. Ask about the 30-minute limit *instead of* the units fix, without making edits. If someone is stuck, ask for the last failed attempt and what evidence would make another attempt worthwhile. No need to discard a working session to show `/clear`.
4. **Give a reviewer a job.** Back in the working session, ask for a separate review with the ticket. If subagents aren't available, use another Plan mode session. Compare its findings with `git status --short` and `git diff HEAD`. Open any new untracked test files as well. Ask the room to choose one claim to verify.
5. **What should we keep?** Open `CLAUDE.md`, then `AGENTS.md`. The test command is already there. The missing protection was the rate test. Ask for one correction delegates want to carry into their next change.

Finish with a demonstration from a delegate. If nobody has a finished fix, take an investigation: *What did you rule out, and how?* Don't project private code or logs.
