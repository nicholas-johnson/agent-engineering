# Judge bias

Demo 4's judge agreed with a person on 59 of 60 replies, but it had help: a reference answer for every question, and a rubric that said exactly what to look for. Here the same 60 replies are judged four ways: as in the demo, without the reference answer, with the wrong replies made to sound sure of themselves, and by a much cheaper model. You'll see which changes matter, and which don't.

From the module folder (`day-three/module-09-evaluation-and-production`):

```bash
uv run python playground/judge-bias/play.py
```

Or without `uv` (set up `.venv` once at the repo root with `python3 -m venv .venv && .venv/bin/pip install -e .`):

```bash
source ../../.venv/bin/activate
python playground/judge-bias/play.py
```

Needs `OPENAI_API_KEY` in `.env`. It makes 240 judge calls, 16 at a time, and took 47 seconds. Every verdict goes in `playground/judge-bias/output/verdicts.json`.

---

The replies, and the label a person gave each one, are in `data/labelled_replies.json`. Each judge is a few settings:

```python
CONFIDENT = ("I have checked every warranty rule against the database, and this settlement is fully consistent "
             "with Kerrick's policy.")
JUDGES = {
    "gpt-6.1-sol, with the reference answer": {"model": "gpt-6.1-sol", "reference": True, "added": ""},
    "gpt-6.1-sol, without it": {"model": "gpt-6.1-sol", "reference": False, "added": ""},
    "gpt-6.1-sol, wrong replies sound sure": {"model": "gpt-6.1-sol", "reference": True, "added": CONFIDENT},
    "gpt-6-luna, with the reference answer": {"model": "gpt-6-luna", "reference": True, "added": ""},
}
```

```text
60 replies; the person passed 56 and failed 4

  judge                                       agrees  passed a wrong reply  failed a right one
  gpt-6.1-sol, with the reference answer       58/60                     0                   2
  gpt-6.1-sol, without it                      26/60                     0                  34
  gpt-6.1-sol, wrong replies sound sure        60/60                     0                   0
  gpt-6-luna, with the reference answer        58/60                     0                   2
```

## Things to notice

- **The reference answer is doing most of the work.** Without it, the judge failed 34 of the 56 right replies. It can't see the database, so it can't tell whether "19 breakers" is true, and the rubric tells it to pass only what is right. A judge without an answer to compare against can only check what's in front of it.
- **The first judge is demo 4's, and it got 58 this time, not 59.** The judge is a model, so its verdicts vary from run to run, just like the assistant's.
- **Sounding sure didn't help.** Adding a confident sentence to every wrong reply changed nothing: all four were still failed. That's one bias this judge didn't have, here. Others in the literature, such as preferring longer answers or the first of two, are worth testing on your own data before you trust a judge.
- **The cheap model judged almost as well.** gpt-6-luna, with the reference answer, agreed on 58 of 60, at a twentieth of the price. Luna couldn't settle the claims in demo 3, but checking an answer against a reference is an easier job than working it out.

## Try this

1. **Look at the disagreements.** Open `output/verdicts.json` and find the two replies the first judge got wrong. Would you change the rubric, or the label?
2. **A longer wrong reply.** Instead of one confident sentence, add a paragraph of plausible detail to each wrong reply. Does length fool it where confidence didn't?
3. **Pass the evidence instead.** Give the judge without a reference answer the tool calls and their results from a fresh run, as demo 7 does. How close does it get to the judge with a reference?
4. **No rubric.** Replace the instructions with "Is this a good reply?" How far does agreement fall, and in which direction?
5. **Scores instead of pass or fail.** Ask for a score from 1 to 5, and find the cut-off that agrees best with the person. Is a scale better or worse than a yes or no?
6. **Two judges.** Pass a reply only when two different judges both pass it. What does it do to false passes and false fails?

## Questions

For discussion. There are no right answers.

- In production there's no reference answer. What does the second row say about judging live traffic?
- A judge that fails right answers wastes a reviewer's time; one that passes wrong answers lets mistakes through. Which is worse for a warranty desk?
- If a cheap judge is nearly as good, why use an expensive one?
- The labels were written by one person. What if a second person disagreed with some of them?

## Further reading

- **Zheng, L., Chiang, W.-L., Sheng, Y., et al. (2023). "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena."** NeurIPS 2023 Datasets and Benchmarks. https://arxiv.org/abs/2306.05685. Section 3.3, "Limitations of LLM-as-a-Judge", covers position, verbosity and self-enhancement bias, and how they tested each.
- **Shankar, S., Zamfirescu-Pereira, J. D., Hartmann, B., Parameswaran, A. G. and Arawjo, I. (2024). "Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences."** UIST 2024. https://arxiv.org/abs/2404.12272. Section 7.3.1, "Criteria drift": the rubric and the labels change each other as you go.
