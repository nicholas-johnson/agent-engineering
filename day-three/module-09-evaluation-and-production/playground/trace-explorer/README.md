# Trace explorer

Demo 7 wrote a trace for every request on a pretend day at Kerrick's support desk: what was asked, which tools were called, how many tokens went each way, what it cost and how long it took. Here you read 120 of those traces, from one real run, for time and money. You'll see which questions are slow and expensive, where the tokens go, and what an alert would catch.

From the module folder (`day-three/module-09-evaluation-and-production`):

```bash
uv run python playground/trace-explorer/play.py
```

Or without `uv` (set up `.venv` once at the repo root with `python3 -m venv .venv && .venv/bin/pip install -e .`):

```bash
source ../../.venv/bin/activate
python playground/trace-explorer/play.py
```

Needs nothing: no API calls. It runs in under a second. The traces are in `traces.jsonl` next to the script: one real run of demo 7 on 26 November 2026, 60 requests answered by v1 and the same 60 by v2, trimmed to the parts this script uses. The alerts go in `playground/trace-explorer/output/alerts.json`.

---

Each line of `traces.jsonl` is one request. The settings at the top turn the averages into a bill and decide what's worth an alert:

```python
SLOW = 10  # seconds: alert on anything slower
EXPENSIVE = 0.01  # dollars: alert on anything dearer
REQUESTS_A_DAY = 500  # to turn the averages into a monthly bill
```

```text
120 traces: 60 from v1, 60 from v2

        typical  slowest 5%  slowest  cost each   a month  calls each
  v1       3.6s        9.9s    10.3s    $0.0041       $62         2.0
  v2       3.1s        8.6s     9.6s    $0.0004        $6         2.1

By kind of question: typical seconds, and cost each
                    spec         selection              data             claim
  v1        2.0s $0.0016      2.3s $0.0017      3.8s $0.0035      9.4s $0.0085
  v2        1.5s $0.0002      1.8s $0.0002      3.1s $0.0003      7.6s $0.0007

Where the tokens go:
  v1: 212,864 in and 6,802 out; 1,731 tokens sent with every model call
  v2: 189,749 in and 7,030 out; 1,471 tokens sent with every model call

Alerts: 2 traces slower than 10 s or dearer than $0.01
  v1 10.3s $0.0089 4 calls: Please settle claim C-1081.
  v1 10.1s $0.0090 4 calls: Please settle claim C-1088.
```

## Things to notice

- **A claim costs five times as much as a spec question.** A claim takes three or four model calls, because the assistant looks things up before it settles. For v1, a spec question takes one. If the desk does more claims, the bill grows faster than the traffic.
- **Almost all the tokens are going in.** v1 sent about 31 tokens in for every one that came out. Most of them are the same every time: the instructions and the handbook, about 1,500 tokens, sent again with every call. That's why demo 2 could estimate a call's cost without running it.
- **The real calls were bigger than demo 2's estimate.** Demo 2 guessed about 1,443 tokens a call for v1, from the length of its prompt. A spec question, which is one call, really sent about 1,530. The average is higher again, 1,731, because later calls in a conversation also carry the tool results so far.
- **Nothing was very slow.** The slowest request took ten seconds. An alert at 10 seconds catches two claims, both from v1, and an alert at a cent catches none. Whether those thresholds are right depends on who's waiting.

## Try this

1. **Cost by tool.** Work out what share of the cost comes from requests that call `settle_claim`. If claims were a third of the traffic, what would the monthly bill be?
2. **Prompt caching.** OpenAI charges less for input tokens it has seen recently. Look up the discount for cached input tokens, assume the repeated 1,500 tokens are cached, and recalculate the bill.
3. **Better alerts.** Instead of fixed thresholds, alert on anything slower than the slowest 5% of yesterday. Split the traces in half to play "yesterday" and "today".
4. **The judge's verdicts.** Each trace says whether the sampled judge passed it. Do failed traces cost more, or take longer, than passed ones?
5. **A chart.** Plot seconds against cost for every trace, coloured by kind of question (`matplotlib` is a `uv add` away). What do the clusters say?
6. **v4's bill.** v4 sends claims to Terra and everything else to Luna. Using the costs by kind, estimate v4's cost per request and monthly bill from these traces, then check your answer against demo 8.

## Questions

For discussion. There are no right answers.

- $62 a month for v1 is less than an hour of someone's time. Was the switch to Luna ever worth testing?
- Which matters more to the person at the desk: the typical time, or the slowest 5%?
- A trace keeps the question and the reply. What would you have to remove before keeping traces for a year? (Module 8 has a playground for that.)
- Who should get the alert when something is slow: the engineers, or the support desk?

## Rabbit holes

- **OpenTelemetry for generative AI.** The conventions at https://github.com/open-telemetry/semantic-conventions-genai describe how a trace of a model call or an agent's step should look, so different tools can read it. Rewrite one line of `traces.jsonl` as spans that follow its agent conventions, and see what this file is missing.
- **A trace viewer.** Arize Phoenix and Langfuse are open-source tools that collect and show traces like these. Send demo 7's traces to one of them running on your own machine, and compare it with this script.
