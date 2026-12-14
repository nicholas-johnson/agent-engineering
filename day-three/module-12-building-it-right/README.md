# Module 12 — Getting Better Results with Codex

> How do I know Codex's done it right? Carry on with your own code from [Module 11](../module-11-planning-a-project/). Make one small change, check what happened and keep one improvement to the way you work.

## Start with the evidence you want

Read your [handover from Module 11](../module-11-planning-a-project/README.md#take-this-into-module-12). Before Codex changes anything, finish these two sentences:

- I'll know the change worked when …
- I'll reject it, even if the tests pass, if …

For the slow search from Module 11, you might want the first result to appear sooner, but reject a fix that shows out-of-date results. You'll need to check both speed and freshness.

Work on the same branch or spare copy. Check `git status` and note any existing changes. Run the relevant checks on the unchanged application so you can recognise old failures later. If you're joining now, [Warm Wake](../module-11-planning-a-project/demo/01_warm_wake.md) has a project and a short handover.

## 1. Choose the right test

Should the first test pass or fail? That depends on what you're asking Codex to do. Leave Plan mode when you're ready to review edits. Check `/permissions` before allowing edits. Ask Codex to change only the test first.

### Fixing a bug

A **regression test** catches a bug if it returns. On the old code you want to see it fail for the reason the user complained about. Decide the expected result yourself before Codex reads the implementation.

**Try it**

> Given [input], when I [action], I expect [result]. Use the project's existing test tools to write the smallest test that catches the problem. Run it and show the expected and actual results. Stop before changing the application.

**Watch for the wrong failure.** A missing import tells you nothing about the bug. If the test passes unexpectedly, check the input, the assertion and whether a mock has replaced the code you're trying to exercise.

### Refactoring working code

A **characterisation test** records behaviour you intend to preserve. It should pass before and after the refactor. Check that the current behaviour is actually desirable before making it a requirement.

**Try it**

> Run [typical input] and [awkward input] through the existing code. Show me the observable results. Ask which ones matter before writing tests. Leave the implementation alone.

For search, the order of results might matter while a generated request ID doesn't. Comparing the entire response could turn an irrelevant difference into a failed test.

**No test suite?** Write down a repeatable command or a short user journey. For a performance problem, time the same journey several times under comparable conditions. Keep the first run separate if later runs benefit from cached data. One fast run is weak evidence.

**Q&A:** What exactly did your check exercise? Could the original problem still happen while the check passes?

## 2. Keep one example back

Give Codex the full requirement and a representative example. Choose a second example yourself, predict the outcome and keep it out of the implementation prompt. This helps you spot a change that works only for the example Codex saw.

For search, try a new query. Then change a record in your local test data and repeat the original query. If the result comes back quickly but still shows the old value, you've learned something a timing check alone would miss.

**Try it**

> Make the first agreed change only. Keep the test and its expected result intact. Run [focused check] after the edit, then [wider checks]. Report the commands, results and anything you couldn't run. If you need to change the public behaviour or add a dependency, stop and explain why. Don't commit.

Start with a fast check Codex can repeat. Follow it with the relevant suite and the project's existing lint and type checks. Run the original example and your second example yourself. If the second case exposes a bug, turn it into a test the team can keep.

**Watch for a moving target.** If Codex wants to relax an assertion, ask what requirement changed. A genuine misunderstanding is a reason to revisit the test together. A failing build on its own isn't.

**Q&A:** What did your second example reveal? Which failures were already present, and which did the change introduce?

## 3. Break the loop

If Codex keeps editing the same function and getting the same failure, press `Esc` to interrupt. Look at what changed before asking it to try again. The next attempt should start with a new observation.

**Try it when you're stuck**

> Stop editing. List the approaches we've tried and what happened each time. Which assumption do they share? Give me one check that could prove it wrong. Predict the result and wait.

**Try it when the fix seems to work**

> Find a plausible input that would expose a flaw in this approach. Explain what should happen and what the current code would do. Don't make changes.

Choose what to keep:

- **Long conversation:** save the failing example, measurements and next check in your notes. Use `/compact` to summarise the chat, then check that Codex still knows the constraints.
- **Wrong direction:** use `/new` and give the fresh chat the symptom and evidence without the previous diagnosis.
- **Wrong edit:** inspect `/diff`. Compare with your starting state and undo only the unwanted changes.

**Changing chats leaves files in place.** A fork shares the working directory too. Use separate worktrees if you want to edit two versions independently.

**Q&A:** What did you stop Codex doing? What evidence would make another attempt worthwhile?

## 4. Give the reviewer a different job

Read the change before reading Codex's summary. In a Git project, these commands answer different questions:

```bash
git status --short
git diff HEAD
```

The first lists changed files, including untracked files. The second shows tracked changes since the last commit, staged and unstaged. Open new untracked files separately. If you've already committed the fix, compare it with the commit you started from instead.

Look for a weakened test, an error that now returns a default, a special case for the example or an unrelated change. Then ask for a second opinion. A **subagent** can examine the work in its own context. A fresh session in the same folder works too.

**Try it**

> Use a separate subagent to review the changes against this requirement: [original goal and behaviour to preserve]. Give it the requirement and the changes, without our explanation of the fix. Ask for a concrete input that could still go wrong. For each concern, cite a file and line and suggest a way to check it. Report only. Don't edit anything.

If you're using a fresh session, ask it to do the review directly. Include the names of new files. Try the strongest counterexample yourself.

**Watch for confident reviews.** Two sessions can make the same mistake. If a reviewer says a result will be stale, ask which sequence of reads and writes would produce it. Test that sequence before accepting the finding.

**Q&A:** Where did you disagree with the reviewer? What would you still want a colleague to check?

## 5. Keep one improvement

Think of the last correction you had to make twice. Where would it do the most good next time?

- **A fact about the project:** put the exact command or a link to a good example in `AGENTS.md`. Check the existing instructions first.
- **A repeated procedure:** keep a reusable prompt. If the team keeps using it, make it a **skill**. A project skill lives in `.agents/skills/<name>/SKILL.md`. Select it with `/skills`.
- **A requirement:** write a test or configure an existing check. A **hook** can run a command at a particular point in Codex's work. A required continuous integration (CI) check can enforce it for changes made by anyone.

For search, the command for starting the local app is a fact. Comparing first and repeat searches is a procedure. Returning an updated record after an edit is behaviour a test can check.

**Try it**

> What did I have to correct during this task? Check what the project already has. Suggest one small change that would prevent a repeat. Tell me where it belongs and how we could check that it helps. Don't make it yet.

**Watch for a growing rulebook.** If the fix is “always remember to check freshness”, try expressing that as a test instead. If you've saved an instruction or prompt, try it in a fresh session on a different example.

**Q&A:** What will you reuse tomorrow? What can you now leave out of your next prompt?

## Before you call it done

- [ ] I ran the original example and a second case.
- [ ] I checked something that must stay the same.
- [ ] I can explain the diff, including changes to tests and new files.
- [ ] I know which checks passed, which failed and which didn't run.
- [ ] I can name the next step or explain why I'm satisfied.

If you're still stuck, bring the symptom, the best evidence you have and one question to the group. Nobody needs to show private code or logs.

## Codex CLI tips and practice

Pick one technique to try on your own change, then use one of the ICC challenges to test it on a second example.

### Before you ask for code

- Use `/status` to check the working directory and session settings. Confirm the branch with `git status -sb`
- Check `/permissions` before working in an unfamiliar repo. Start with read-only access for investigation
- Use `/mention` to attach a failing test and a nearby passing one. Ask where their paths first differ
- Try `/plan` with “Which decision would change your approach? Ask me that first.”

### Give Codex a concrete finish line

- **Input** — “Use this sample folder and this version of the release checklist.”
- **Result** — “List missing relative paths in alphabetical order, one per line.”
- **Boundary** — “Leave the release folder untouched. Stop if the checklist is ambiguous.”
- **Proof** — “Show the output for a complete folder and one missing a file.”

### Get more from a failing test

- Paste the exact command, working directory and first relevant error. Remove secrets from the output
- Ask “Did the assertion fail, or did the test never reach it?” Fix setup problems separately
- Run the same command twice with unchanged inputs. Investigate inconsistent results before editing
- Ask Codex to predict the failure message. Compare it with the actual one

### Keep the patch easy to review

- Ask for the smallest set of files that need to change and a reason for each
- Point to a working implementation. Ask Codex to reuse its error handling and naming conventions
- Ask it to pause before adding a dependency or changing a public interface
- Inspect `/diff` after the first change. Keep unrelated formatting out of the patch

### Pick the right conversation

- **Returning tomorrow?** Give the chat a useful name with `/rename`. Reopen it with `codex resume` from the shell
- **Two plausible fixes?** Use `/fork` to explore the second plan. Both chats can still edit the same files
- **Long investigation?** Save the key observations, then use `/compact` to shorten the history
- **Fresh diagnosis?** Use `/new` and share only the symptoms, evidence and constraints

### Make the review earn its keep

- Run `/review` on the change. Start with the finding most likely to affect a user
- Ask “What input reaches this line? Show the path from the caller.”
- Turn the strongest finding into a failing test before asking for a fix
- Ask for a final list of checks run, results and anything skipped. Follow up on missing evidence

### Make the next session easier

- Put the shortest reliable test command in `AGENTS.md`. Include the directory to run it from
- Keep local conventions near the code they apply to. Check for a nested `AGENTS.md` first
- Browse `/skills` before writing a new routine. Try an existing skill on a small example
- Test your instructions in a fresh chat. See whether Codex can repeat the task without coaching

### ICC — Challenge the search bot

- Give Codex a sample Jira issue and a Zendesk ticket about the same fault that use different words
- Add a decoy that also says “timeout” but describes a different failure
- Ask “Which sentence in each ticket supports the match? Link back to both records.”
- Hide the resolution in one example. Does the bot admit when the fix is unknown?

### ICC — Check the C# port of CT

- Capture one synthetic transaction and the verdict from the existing CT. Keep that result as your reference
- Ask Codex to trace the decision and identify the smallest input change that should flip it
- Run both inputs through the old and new code. Compare verdicts and reason codes side by side
- If the results differ, ask for the first intermediate value that diverges. Check it before changing the port

### ICC — Catch a missing file

- Start with a complete sample release. Ask Codex to predict what a clean report looks like
- In a copy, move a required applet into the wrong folder. Can a filename-only check spot it?
- Try an unreadable checklist. Make sure the tool distinguishes “could not check” from “all present”
- Run the checker twice. Compare the reports and confirm the release files stayed unchanged

See the [Codex CLI commands](https://developers.openai.com/codex/cli/slash-commands/), [project instructions](https://developers.openai.com/codex/guides/agents-md/) and [skills guide](https://developers.openai.com/codex/skills/).

## Slides and optional reading

Run `pnpm slides:12` from the course root. For more on testing, MCP tools, static analysis and build pipelines, see the separate [Building It Right](building-it-right.md) reference.
