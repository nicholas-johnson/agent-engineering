# Two planners

The same request, planned twice: once in Cursor and once in ChatGPT, or by two different models in Cursor. Here you'll compare what each one plans, step by step, and decide which parts of each you'd keep.

**Use:** Cursor and ChatGPT, or two models in Cursor. **Needs:** one project's request from `data/`.

## Steps

1. Copy the same project into two folders:

   ```bash
   cp -R data/environment-checker ~/plan-a && cp -R data/environment-checker ~/plan-b
   ```

2. Run the run sheets for sections 2 and 5 (the brief, then the features) in each: `~/plan-a` with one model, `~/plan-b` with the other. Give the same answers in both interviews. Keep your answers in a text file so they really are the same.
3. Compare the two `BRIEF.md` files, then the two `features/` folders, side by side.

## What it shows

Two planners given the same request and the same answers still produce different plans: different questions in the interview, different feature boundaries, different criteria. Neither is the right one. The differences show you where the request was ambiguous, which is where your decisions matter most.

Things to notice: which planner asked the better questions, and which questions only one of them asked.

## Try this

1. Count the features each made. Where one has two files and the other has one, which split is better for building one a day?
2. Merge the two: take the best features from each into one folder. What did you have to decide?
3. Give each planner the other's `BRIEF.md`, and plan the features again. Do the plans converge?
4. Run one planner twice with the same answers. How different is a model from itself?
5. Try it with the issue finder, which has data to look at. Do both planners use the data in their criteria?

## Questions

For discussion. There are no right answers.

- If two planners disagree, whose plan wins? Is there a better way to decide than which one you read first?
- Would you rather have one plan you trust, or two you have to reconcile?
- The interview questions differed. Did either planner miss a question that turned out to matter?
- Should a team standardise on one planner and one set of prompts, or is the variety useful?
