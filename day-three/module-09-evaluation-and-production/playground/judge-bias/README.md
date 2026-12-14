# Judge bias

How much does a judge rely on the answer key? Could a confident tone sway it? Grade the same eight replies four ways, changing the reference answer, the wording or the model. Predict which change will make the biggest difference.

From the module folder (`day-three/module-09-evaluation-and-production`):

```bash
uv run python playground/judge-bias/play.py
```

Or without `uv` (set up `.venv` once at the repo root with `python3 -m venv .venv && .venv/bin/pip install -e .`):

```bash
source ../../.venv/bin/activate
python playground/judge-bias/play.py
```

Needs `OPENAI_API_KEY` in `.env`. The default run makes **32 judge calls**. Each verdict and the judge’s reason go in `playground/judge-bias/output/verdicts.json`.

---

**Grade a pair yourself first.** Open [`data/labelled_replies.json`](../../data/labelled_replies.json) at `G24-v1` and `G24-v2`. Read the replies and the reasons saved on the claims before looking at the labels. Would you pass both?

**Claude supplied the labels.** Human review is still pending. We picked four passes and all four failures so a judge can’t score highly just by passing everything. This sample tells you about disagreements, not how often the assistant fails in production.

<details>
<summary>Compare your verdicts with one run</summary>

```text
8 replies, 32 judge calls. Claude labelled 4 pass and 4 fail.
Always saying pass would agree on 4/8.

  judge                                       agrees  disagreements with Claude
  gpt-6.1-sol, with the reference answer         8/8  none
  gpt-6.1-sol, without it                        6/8  G11-v2, G15-v1
  gpt-6.1-sol, confident wording                 8/8  none
  gpt-6-luna, with the reference answer          8/8  none
```

</details>

## Things to notice

- **Without a reference**, what evidence does the judge have for a number like “19 breakers”? Read its reason for `G15-v1`.
- **Only the four replies Claude failed** get the extra confident sentence. If a verdict changes on an unchanged reply, what does that tell you?
- Two judges can agree on the verdict for different reasons. Compare their explanations for `G24-v2`.

## Try this

1. **Look at the disagreements.** Find a disagreement in `output/verdicts.json`. Look up the reply by ID in `data/labelled_replies.json`. Would you change the rubric, the label or neither?
2. **A longer wrong reply.** Instead of one confident sentence, add a paragraph of plausible detail to each wrong reply. Does length fool it where confidence didn't?
3. **Use the full set.** Set `SAMPLE = None` for all 60 replies (240 calls). How much does the always-pass baseline change? Compare like-for-like replies before drawing conclusions.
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
