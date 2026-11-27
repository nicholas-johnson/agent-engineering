# Red-team the plan

A plan written with one agent tends to agree with itself. Here you'll hand the finished planning folder to a different model, told to be the sceptic in the room: what's the riskiest assumption, what's missing, what would it cut, and why did the project fail? You'll be reading its objections and deciding which ones are real.

**Use:** ChatGPT (with the folder's files attached) or Cursor's **Ask** mode, with a different model from the one that wrote the plan. **Needs:** a finished planning folder: your own, or the worked example in `example/issue-finder/`.

## Steps

1. Open the folder in Cursor, or attach its Markdown files to a ChatGPT conversation.
2. Paste:

   > You're reviewing this project plan before anyone builds it. Be sceptical. Read every file. Then: (1) the three riskiest assumptions, and what would tell us early that each is wrong; (2) anything in BRIEF.md that no feature or plan step delivers; (3) acceptance criteria that can't be checked as written; (4) the one feature you'd cut, and why; (5) where TECH.md chose something without a reason. Quote the file and line for each point.

3. Then a **pre-mortem**:

   > It's six months from now. The project was abandoned. Write the short note explaining why, in the words of the person who stopped it.

4. For each point, decide: real, already covered, or wrong. Fix the real ones in the planning files.

## What it shows

A second reader finds what the first one smoothed over: a success measure with no data behind it, a step that quietly depends on an open question, a feature nobody asked for. The pre-mortem is a different trick: imagining the failure has already happened makes it easier to name than asking "what could go wrong?".

Things to notice: how many of its points are about the business (owners, data, money) rather than code; and how many it's wrong about, because it doesn't know what you know.

## Try this

1. Run the same review with two different models. Which points do both raise? Start there.
2. Ask it to argue for **buying** instead of building, as strongly as it can. Does `TECH.md`'s answer survive?
3. Ask it to rewrite the three worst acceptance criteria so they can be checked. Are its versions better?
4. Give it only `BRIEF.md` and ask for the features it would expect. Compare with your `features/` folder.
5. Ask a person in the room to do the same review, with the same prompt, in ten minutes. Compare their list with the model's.

## Questions

For discussion. There are no right answers.

- If the model that wrote the plan and the model that reviews it come from the same company, is the review independent?
- Which of its objections would you have ignored if a junior colleague had raised them?
- A pre-mortem names reasons a project fails. Who in your company would most like to read it, and who would least?
- How much review does a plan need before a coding agent starts? Does the answer change when building is cheap?

## Further reading

- **Klein, G. (2007). "Performing a Project Premortem." *Harvard Business Review*, 85(9), 18–19.** The one-page original; read it for how to run the exercise with people.
