# Run sheet: the plan

The live demo for section 7. Cursor puts the features in order as small steps, each with a check, and writes `AGENTS.md` for the agent that will build it. Then the building starts.

Carry on in the same folder. Start a new chat and choose **Agent** mode.

## 1. The plan

Paste:

> Read everything in this folder. Write PLAN.md: the features in features/ in the order to build them, as small steps. Step 1 is the thinnest version that works end to end, including part two: one tool, called by a real client. For each step, say which feature files it covers, what will exist at the end, and how we'll check it: which acceptance criteria will pass. No step should take more than a day.

## 2. Instructions for the builder

Paste:

> Write AGENTS.md for the coding agent that will build this. Say what the project is in two sentences; where the planning files are and which to read before each step; the commands to set up, run and test it (write TODO for ones that don't exist yet); and what "done" means for a step: its acceptance criteria pass, the earlier steps still pass, and PLAN.md is updated. Keep it under 40 lines.

```bash
git add PLAN.md AGENTS.md && git commit -qm "Plan"
```

## 3. Start building

Start a new chat in **Plan** mode and type:

> Plan step 1 of PLAN.md.

Read its plan, change anything you'd do differently, then build it. You'll carry on with the same project in Module 12.

Point out:

- Step 1 goes all the way through, thinly: read the data, search it, show it, and one tool called from Cursor. Everything after makes a part better. Nothing waits until the end to be joined up.
- Every step says how we'll know it's done. Those checks are what Module 12 makes automatic.
- Cursor reads `AGENTS.md` by itself, in every chat. It's short because it points at the other files rather than repeating them.
- A new chat for each step. The planning files are the memory, not the conversation.
