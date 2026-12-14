# Judge bias

How much does a judge rely on the answer key? Could a confident tone sway it? Grade the same 60 replies four ways, changing the reference answer, the wording or the model. Predict which change will make the biggest difference.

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

**Claude labelled the replies** in `data/labelled_replies.json`. The script calls the labeller “the person”, but human review is still pending. The scores measure agreement with Claude.

Here are the four versions of the judge:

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

- **Start with a baseline.** Claude passed 56 replies. A judge that always said “pass” would agree on 56/60 without reading a word.
- **Without a reference**, the judge rejected 34 replies Claude passed. It couldn’t check a claim like “19 breakers” against the database either.
- **Only four replies were made to sound more confident.** The judge still rejected all four. The change from 58 to 60 came from replies whose wording hadn’t changed.
- **With the reference answer**, both models agreed with Claude on 58/60. Did they disagree on the same two replies?

## Try this

1. **Look at the disagreements.** Find a disagreement in `output/verdicts.json`. Look up the reply by ID in `data/labelled_replies.json`. Would you change the rubric, the label or neither?
2. **A longer wrong reply.** Instead of one confident sentence, add a paragraph of plausible detail to each wrong reply. Does length fool it where confidence didn't?
3. **Pass the evidence instead.** Give the judge without a reference answer the tool calls and their results from a fresh run, as demo 7 does. How close does it get to the judge with a reference?
4. **No rubric.** Replace the instructions with "Is this a good reply?" How far does agreement fall, and in which direction?
5. **Scores instead of pass or fail.** Ask for a score from 1 to 5. Which cut-off gives the closest agreement with the saved labels?
6. **Two judges.** Pass a reply only when two different judges both pass it. What does it do to false passes and false fails?

## Questions

For discussion. There are no right answers.

- In production there's no reference answer. What does the second row say about judging live traffic?
- A judge that fails right answers wastes a reviewer's time; one that passes wrong answers lets mistakes through. Which is worse for a warranty desk?
- If a cheap judge is nearly as good, why use an expensive one?
- Which replies would you ask a warranty expert to check first?

## Further reading

- **Zheng, L., Chiang, W.-L., Sheng, Y., et al. (2023). "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena."** NeurIPS 2023 Datasets and Benchmarks. https://arxiv.org/abs/2306.05685. Section 3.3, "Limitations of LLM-as-a-Judge", covers position, verbosity and self-enhancement bias, and how they tested each.
- **Shankar, S., Zamfirescu-Pereira, J. D., Hartmann, B., Parameswaran, A. G. and Arawjo, I. (2024). "Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences."** UIST 2024. https://arxiv.org/abs/2404.12272. Section 7.3.1, "Criteria drift": the rubric and the labels change each other as you go.
