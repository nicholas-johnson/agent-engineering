# Criteria to tests

Section 5 said each acceptance criterion is a test waiting to be written. Here you'll write them, before there's any code: take one feature file and have Cursor turn its criteria into tests that fail. The interesting part is what doesn't turn into a test.

**Use:** Cursor, **Agent** mode. **Needs:** a feature file with acceptance criteria: your own, or one from `example/issue-finder/features/`, with the data from `data/issue-finder/`.

## Steps

1. Make a folder with the worked example's planning files and the data:

   ```bash
   mkdir -p ~/criteria-to-tests && cp -R example/issue-finder/* data/issue-finder/* ~/criteria-to-tests/
   cd ~/criteria-to-tests && git init -q && git add . && git commit -qm "Start"
   ```

2. Open it in Cursor. In Agent mode, paste:

   > Read AGENTS.md and features/import-tickets.md. Write pytest tests, one per acceptance criterion, named after the criterion, in tests/test_import_tickets.py. Don't write the code they test: import it from a module called issue_finder that doesn't exist yet. Then run them; they should all fail because the module is missing. List any criterion you couldn't turn into a test, and why.

3. Read the tests. For each one, ask: if this passes, is the criterion really met?

4. Now ask it to write `issue_finder` until the tests pass, and read what it changed.

## What it shows

Writing the test first shows whether a criterion means anything. "There are 37 tickets" is easy. "Its versions where it has them" needs a decision about what "has" means. The tests also become the agent's target: in step 4 it has something to pass, and you have something to check it against that it didn't write after the fact.

Things to notice: whether, in step 4, it changed a test instead of the code. `AGENTS.md` says not to.

## Try this

1. Do the same with `features/find-similar-tickets.md`. Which criteria need a model, a key or a golden set to test?
2. Write one criterion that can't be tested ("the search should feel fast") into a feature file. What does the agent do with it?
3. Ask for the tests in Given / When / Then style with `pytest-bdd`, reading the feature file directly. Is that clearer, or just more machinery?
4. Break the code on purpose after step 4. Do the tests catch it?
5. Ask the agent which criteria are missing: what could go wrong that no test checks?

## Questions

For discussion. There are no right answers.

- If the agent writes the tests and the code, what are the tests evidence of?
- A criterion that can't be tested: is the feature wrong, or the criterion?
- Who should own the acceptance criteria: the person who asked for the feature, or the person (or agent) who builds it?
- Module 12 is about checking work automatically. Which of these tests would you run on every change, and which only before a release?

## Further reading

- **Beck, K. (2002). *Test-Driven Development: By Example.* Addison-Wesley.** Part I, where the tests come before the code, one at a time.
