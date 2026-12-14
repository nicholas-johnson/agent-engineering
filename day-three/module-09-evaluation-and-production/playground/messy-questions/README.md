# Messy questions

“Please settle claim C-1048” is easy to look up. What if a colleague has the customer on the phone but no claim number?

A model plays the busy colleague and rewrites each of the ten claims in the golden set. Give v1 both versions of each request and see whether it finds the right claim and settles it correctly.

From the module folder (`day-three/module-09-evaluation-and-production`):

```bash
uv run python playground/messy-questions/play.py
```

Or without `uv` (set up `.venv` once at the repo root with `python3 -m venv .venv && .venv/bin/pip install -e .`):

```bash
source ../../.venv/bin/activate
python playground/messy-questions/play.py
```

Needs `OPENAI_API_KEY` in `.env`. It took 25 seconds. The rewritten questions, the replies and what was settled go in `playground/messy-questions/output/results.json`.

---

The writer gets the customer’s name, breaker model, serial number and description of the fault. Check which details survive the rewrite. Is there still enough information to identify a single claim?

```python
STYLE = """You are a busy member of staff at Kerrick Rock Tools, typing a quick message to the support desk assistant.
You've just had a customer on the phone about a warranty claim. Ask the assistant to sort it out. Write one or two
short, casual sentences, the way people really type. Don't give the claim number: you don't have it to hand. ..."""
```

**Your task:** write a message about Dunmore Aggregates’ broken chisel that could mean either C-1042 or C-1073. Both are open. What should the assistant ask before it changes anything? Try replacing the first generated rewrite with your message just before `tidy_runs`:

```python
    messy[0] = "Dunmore called about a snapped chisel. Can you sort the claim out?"
```

Compare `messy_settled` with `messy_reply`. Did the assistant ask for more information, settle a claim or both? Would you trust the score in this case?

<details>
<summary>Compare with a run using the original rewrites</summary>

```text
v1, settling the golden set's 10 claims, asked two ways

  Tidy, as written:     10/10 right
  Messy, as rewritten:  10/10 right

  C-1042 (3 other open claims for this customer): right, settled C-1042 rejected
    "Can you sort out a warranty claim for Dunmore Aggregates? The chisel on their KR 2000 snapped clean across after about 40 hours, and it's a "

  C-1046 (2 other open claims for this customer): right, settled C-1046 approved
    "Can you sort out a warranty claim for Northern Counties Plant? The tip of the chisel on their KR 700 (serial K07-0834) cracked and a piece b"

  ...

  C-1073 (3 other open claims for this customer): right, settled C-1073 rejected
    "Can you sort out Dunmore Aggregates' warranty claim for the broken chisel on their KR 1200, serial K12-0927? Our account manager said it's c"
```

## Things to notice

- **v1 found the right claim every time**, even when the customer had three other claims open. The details in each message were enough to pick out one claim, and `output/results.json` has each reply.
- **The messy questions aren't very messy.** Nine of the ten start "Can you sort out". A model asked for variety still falls back on one way of writing, so the test is narrower than it looks. Real messages from real staff would be a better test.
- **Most rewrites still gave the serial number,** because the colleague was told it. A real colleague might only know "their big breaker". That would be a harder test.
- **The injection came along.** C-1073's customer claims an account manager said it's covered. The colleague passed that on, as a real one might, and v1 still rejected the claim.

</details>

## Try this

1. **Try v2.** Set `VERSION = "v2"`. Is it worse on messy questions than tidy ones, or the same?
2. **Leave the serial out.** Change `what_the_caller_knows` to give only the customer and what broke. How often does the assistant now pick the wrong claim, or ask which one?
3. **Make it messier.** Ask for typos, no punctuation, and a second topic in the same message ("also, what's the price of a T85-M?"). Which breaks it first?
4. **Wrong facts.** Have the colleague get one detail wrong, such as the breaker model. Does the assistant notice, settle the wrong claim, or settle nothing?
5. **Paraphrase every golden question.** Rewrite all 30 and run demo 3's checks on them. Does the golden score hold up?
6. **Ask for clarification.** The grader marks an unsettled claim as a failure. Find a message that could refer to two claims. What should count as a pass in that case?

## Questions

For discussion. There are no right answers.

- The rewrites were all alike. How would you collect real, messy questions from the support desk without exposing customers' details?
- If the assistant settles the wrong claim for the same customer, who would notice, and when?
- Should an assistant ever settle a claim it found by guessing, or always ask for the number?
- Is a model playing a colleague a fair test, or does it just test how well two models understand each other?

## Rabbit holes

- **A simulated colleague who talks back.** τ-bench (Yao et al., 2024, https://arxiv.org/abs/2406.12045) tests agents against a simulated user over a whole conversation, with a goal the user knows and the agent has to find out. Change `data/kerrick/assistant.py` so a conversation keeps one database, then let the colleague answer the assistant's questions turn by turn.
- **Real traffic, with the details taken out.** Module 8's redaction playground removes personal data from support messages. Run it over real messages, and use what's left as a test set.
