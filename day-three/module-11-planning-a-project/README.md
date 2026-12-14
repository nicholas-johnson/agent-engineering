# Module 11 — Working with Codex

> How do I get Codex to do the right thing? Bring one problem from your own code. Use Codex to clarify the goal, trace a real example, test an explanation and agree a small change. In [Module 12](../module-12-building-it-right/) you'll make the change and check it.

## Pick a job

Choose something you'd like to fix in code you know. A useful starting point is a sentence you might hear from a user: *I have to wait ages for the first search result.* We'll use that example throughout. Substitute your own problem in the prompts.

By the end you should be able to explain what needs to change, point to the code involved and name a check that would convince you. If the cause is still a mystery, a reproducible failure and a good next question are useful results too.

Use a project you're allowed to work on with Codex. Work on a clean branch or a spare copy, with local examples free of secrets and customer data. No suitable project? Pair up or use [Warm Wake](demo/01_warm_wake.md) from Module 7.

In your project folder, check `git status` if you use Git. Start `codex` and enter `/plan`. In **Plan mode**, Codex can investigate and propose a change before you approve edits.

Each round has a technique, a prompt to try and a question for the group. You can talk about what happened without showing anyone your code.

## 1. Let Codex interview you

“Cache the search results” sounds like a precise request. Codex could implement it perfectly and leave the first search just as slow. A cache helps when you can reuse an earlier answer. What if everyone searches for something different?

When a request already contains a solution, describe the symptom instead. You know what your users care about. Codex can help you spot decisions you haven't made yet.

**Try it**

> The problem is: [describe what someone notices]. Interview me one question at a time. Wait for each answer. Ask for a real example, who it affects, what would count as success and what must keep working. Then summarise what we agreed and list any unanswered questions. Hold off on solutions.

For the search example, think about when the clock starts and stops. Is it the time from pressing Return to seeing the first result, or the time until every result has loaded? Would an answer from yesterday be any use?

**Watch for invented requirements.** If Codex supplies a target you never agreed, ask it to mark the target as an open question. Write down who can answer it.

**Q&A:** Which answer changed the job? What would Codex have built if you'd stopped after your first sentence?

## 2. Point to a good example

Use this when Codex has found several plausible files or is about to invent a new way of doing something your project already does. Type `@` and select a relevant file. A nearby test can be a better starting point than the largest file in the application.

Suppose search is slow on the main page but feels quick in a smaller search box elsewhere. Following the same query through both can reveal where the two paths first differ.

**Try it**

> Start at [file or test] with [one input]. Trace it from the user's action to the visible result. Compare it with [a working example]. Where do the paths first differ? Cite the files and lines. Which parts did you infer? Don't edit anything.

Open one reference. Does that function actually run for your input? Check the caller, the condition that selects it and any configuration that might send you down another path.

**If it used to work**, ask a narrower follow-up:

> Look at the Git history of the relevant lines. Find the change most likely to explain the difference. What did it change? How could we check whether it caused this problem?

**Watch for a persuasive coincidence.** The last person to touch a line may only have renamed a variable. A commit gives you a lead to test, not a verdict.

**Q&A:** What did Codex find that you didn't know? Which existing example would you give a new colleague?

## 3. Make the problem smaller

A **minimal reproducer** is the smallest example you can find that still shows the problem. It's easier to investigate a single request than a whole morning's logs. Keep the original example too: you'll need it to check the eventual fix.

**Try it**

> Help me reduce [example] to a small local check. Suggest one thing to remove at a time. Give me two possible causes and predict what I'd observe for each. What single measurement would best tell them apart? Wait for my result before suggesting a change.

For the slow search, note when the user submits the query, when the request leaves the browser, when the response arrives and when the result appears. A long wait **before the request leaves** points to different code from a long wait **after the response arrives**. If the wait is in between, you'll need another measurement to separate network time from server work.

**Watch for a disappearing problem.** If removing a filter makes the search fast, put it back and repeat the check. You've found a useful difference. You haven't yet shown why the filter matters. Change one thing at a time.

**Refactoring working code?** Pick a typical input and an awkward one. Predict which paths they'll take and record the current behaviour. In Module 12 you'll decide which parts to preserve.

**Q&A:** What did your check rule out? If you couldn't reproduce the problem, what differs between your environment and the one where it happens?

## 4. Set limits on the job

When Codex proposes a fix, ask for an alternative that uses what you already have. Compare how much code each approach touches, who else uses it and how easily you could undo it.

**Try it**

> Compare the smallest change that would meet our goal with one alternative. Check who else calls the affected code. For each option, tell me what could break and how we'd find out. Recommend one. Name the first test, the files you'd change and where you'd stop. Wait for approval.

Give Codex a specific reason to stop. For example:

> Keep the public API and the order of results unchanged. If the fix needs a new dependency, a change to shared settings or a different definition of success, stop and ask me first.

**Watch for a plan that quietly changes the goal.** Showing a loading spinner sooner may be useful, but it won't get the first result to the user sooner. Check each proposed step against the symptom from section 1.

A prompt describes your agreement. **Permissions** control which tool actions Codex can take without asking. Review `/permissions` separately. If a command needs approval, check what it will change and where it will run before agreeing.

**Q&A:** Which part of the plan did you cut? What decision would you want to make yourself even if Codex could carry it out?

## 5. Decide what Codex should remember

If you had to explain the same thing again tomorrow, where would you want to find it?

- **Project instructions:** put stable facts in `AGENTS.md`, such as the test command, a convention worth following or the location of a good example. Before adding anything, ask Codex which instructions apply to the file you traced. Check the project root and any nested `AGENTS.md` files along that path.
- **Task handover:** keep the failing input, measurements, rejected explanations and current decision with the task. A future change to a different feature doesn't need your entire investigation.

**Try it**

> Write a short handover for someone starting a fresh session. Separate observations from guesses. Include the steps to reproduce the problem, the expected result, what must stay the same, the agreed scope and the first check. Flag anything we haven't verified.

Read it before passing it on. Open a second `codex` session in the same folder, enter `/plan`, paste the handover and ask:

> What would you do first, and why? What information are you missing? Don't edit anything.

**Watch for guesses turning into facts.** “The query is slow” is a stronger claim than “the user waits a long time”. If you haven't timed the query, correct the handover. A fresh conversation still has access to the same project files, so keep only one session making edits.

**Q&A:** What did the new session misunderstand? Was the missing detail a fact about the project or a decision about this job?

## Take this into Module 12

Copy this into your notes. If a line is still uncertain, say so.

```text
Who is affected and what they notice:
How to reproduce it:
Expected result:
Behaviour to preserve:
What I observed and what I ruled out:
Smallest agreed change, or next investigation:
First check and when to stop:
```

Bring the handover to the next workshop so you can pick up in a fresh session. Continue with [Module 12 — Getting Better Results with Codex](../module-12-building-it-right/README.md).

## Codex CLI quick reference

Run `codex` from your project folder. At the Codex prompt, use these controls during the workshop.

- `/plan` starts Plan mode. Stay here while you investigate and agree the scope.
- `@` lets you select a file to include in your prompt.
- `/permissions` lets you review or change what Codex can do without approval.
- `/status` shows the current session settings.
- To test a handover, start a fresh `codex` session in the same folder. To reopen a saved conversation, run `codex resume` from the shell.

See the [Codex CLI guide](https://developers.openai.com/codex/cli/), [commands](https://developers.openai.com/codex/cli/slash-commands/) and [project instructions](https://developers.openai.com/codex/guides/agents-md/).

## Slides and optional practice

Run `pnpm slides:11` from the course root. For a separate exercise in planning new software, see [Planning a Project](planning-a-project.md), the [playground](playground/README.md) and [further reading](further-reading/README.md).
