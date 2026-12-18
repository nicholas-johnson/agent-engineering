# Playground

Choose a job and take it from a customer's request to a working result with **Claude Code**. Start with **Night trunks** if you have twenty minutes. For a longer session, try one job from each group. None needs the demos or a payroll file.

| Job     | Exercise                          | What you'll show                                           | Needs                                           |
| ------- | --------------------------------- | ---------------------------------------------------------- | ----------------------------------------------- |
| Upgrade | [Night trunks](late-runs/)        | The same delivery board without jQuery                     | Browser                                         |
| Upgrade | [Reorder](reorder/)               | A replacement morning order and a separate buying decision | Runtime of your choice; IIS optional            |
| Upgrade | [Shelf life](shelf-life/)         | A stock report you can reproduce on another day            | Runtime of your choice; legacy PHP optional     |
| Extend  | [Dispatch board](dispatch-board/) | A working loading door that can put a bay on hold          | Node.js 22.12+, npm, desktop                    |
| Extend  | [Visitor book](visitor-book/)     | A new endpoint on a running reception API                  | Node.js 22.12+                                  |
| Build   | [Bench list](bench-list/)         | A packing window tested on two orders                      | UI toolkit of your choice                       |
| Build   | [Mileage log](mileage-log/)       | A command-line audit that a nightly job can use            | Runtime of your choice; Node.js for the checker |

## Start with a clean project

From `day-03/module-10-architecture`, run the setup for your exercise. For example:

```sh
node playground/start.mjs late-runs
cd ~/fenwick-labs/late-runs
git init
git add .
git commit -m "Starting project"
claude
```

The copier uses Node.js 22.12+ with no packages. It leaves teaching notes, extra cases and dependencies behind. It refuses to overwrite previous work. Without Node, copy just the starter files named in the exercise into a new folder outside the course repository. Keep this guide open separately. All the records are fictional.

## How to work

1. **Look first.** Run the original if you can. For a new build, read the brief and try the job by hand. Write down one thing you expect to see.
2. **Set the context.** Start Claude Code in the copy. Give it the customer's words. Ask what it can prove from the files and what it needs you to decide. Hold off on edits.
3. **Agree a check.** For an upgrade, record today's behaviour in `BEHAVIOUR.md`. For an extension, agree `PLAN.md`. For a new build, turn the brief into `SPEC.md`. In Plan mode, review the proposal before allowing Claude to write the document.
4. **Build a small piece.** Stay in the conversation. Run the change yourself. When it disagrees with your expectation, give Claude the exact input, expected result and actual result.
5. **Check it independently.** Keep the extra cases out of Claude's first prompt. Try them after its own tests pass. Review `git status` as well as `git diff` so you see new files too.

Finish by showing someone the working result, one decision you made and one case that could have fooled you. The **Try this** sections are optional extensions.
