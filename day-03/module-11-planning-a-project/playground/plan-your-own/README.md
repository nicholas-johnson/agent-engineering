# Plan your own

The run sheets work on any request. Here you'll take a small one from your own work and plan it the same way: a folder, a request, and the seven steps, with you as the business. It's the closest thing to what you'd do on Monday.

**Use:** Cursor. **Needs:** a request from your own work, small enough to build in a week: an internal tool, a report, a check someone does by hand. Leave out anything confidential, or describe it in general terms.

## Steps

1. Make a folder with one file, `REQUEST.md`: who asked, what they asked for in their words, and part two if there is one (tools a model could use, or an agent).

   ```bash
   mkdir ~/my-project && cd ~/my-project && git init -q
   ```

2. Work through the run sheets in `demo/` in order: the brief, research, UX, features, technology and the plan. Commit after each step.
3. Before you build anything, show `BRIEF.md` and `mockup.html` to the person who asked for it. Change the folder with what they say.

## What it shows

On the course's projects, someone else made up the answers. On your own, you'll find out which interview questions you can't answer, and that those are the most valuable part of the brief. You'll also see how much of the plan is about people and permissions rather than code.

Things to notice: how many open questions have an owner who isn't in the room, and how much of the plan depends on them.

## Try this

1. Start with section 1's question: what kind of thing is it? Does your project need a model at all?
2. Write the acceptance criteria with real examples from your own data, the way the worked example uses ticket numbers.
3. Time each planning step. Which took longest, and was it the agent or you?
4. Hand the folder to a colleague with no explanation. Can they say what will be built, and how it will be checked?
5. Build step 1 of the plan, in a new chat. Did the check it names tell you it was done?

## Questions

For discussion. There are no right answers.

- How long should planning take for a project an agent can build in a week?
- Which file would you keep writing even if you never used an AI agent again?
- Your request had no part two, or a forced one. When are MCP tools for a project worth the work?
- Who in your organisation should see the brief before anything is built?
