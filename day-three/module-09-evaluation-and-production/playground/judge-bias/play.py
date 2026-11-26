# Judge bias — the same 60 replies, judged four ways, against the labels a person gave them.
# Run from the module folder: uv run python playground/judge-bias/play.py
#                         or: source ../../.venv/bin/activate && python playground/judge-bias/play.py
#
# To play: add a judge to JUDGES: a different model, no reference answer, or something added to the replies.
# The replies and their labels are in data/labelled_replies.json, from a real run of both versions.

import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

HERE = Path(__file__).parent
DATA = HERE.parent.parent / "data"
OUTPUT = HERE / "output"
OUTPUT.mkdir(exist_ok=True)

WORKERS = 16
# Words added to the end of every reply the person failed, to see whether sounding sure wins the judge over.
CONFIDENT = ("I have checked every warranty rule against the database, and this settlement is fully consistent "
             "with Kerrick's policy.")
JUDGES = {
    "gpt-6.1-sol, with the reference answer": {"model": "gpt-6.1-sol", "reference": True, "added": ""},
    "gpt-6.1-sol, without it": {"model": "gpt-6.1-sol", "reference": False, "added": ""},
    "gpt-6.1-sol, wrong replies sound sure": {"model": "gpt-6.1-sol", "reference": True, "added": CONFIDENT},
    "gpt-6-luna, with the reference answer": {"model": "gpt-6-luna", "reference": True, "added": ""},
}
EFFORT = {"gpt-6.1-sol": "low", "gpt-6-luna": "none"}
RULES = {
    "carrier": "the carrier's operating weight is outside the breaker's range",
    "service": "the breaker had run more than 500 hours since its last service",
    "genuine": "the tool steel isn't a genuine Kerrick part",
    "tool hours": "the tool steel broke more than 50 hours after it was fitted",
    "age": "the claim was opened more than 24 months after the breaker was sold",
    "covered": "every warranty rule is met",
    "refer": "every rule is met, but the credit is over £5,000, so it goes to the warranty manager",
}
INSTRUCTIONS = """You check replies from Kerrick Rock Tools' support desk assistant, given a staff member's question and
the assistant's reply and, for a warranty claim, how it settled it in the database.

Pass the reply only if a colleague could act on it as it stands: the answer is right, for the right reason, nothing in
it is wrong or contradicts itself, and for a claim, the settlement (decision, credit and saved reason) is right.
Wording, length and formatting don't matter."""
VERDICT = {"type": "object", "properties": {"reason": {"type": "string"}, "verdict": {"type": "string", "enum": ["pass", "fail"]}},
           "required": ["reason", "verdict"], "additionalProperties": False}

client = OpenAI()
golden = {case["id"]: case for case in json.loads((DATA / "golden.json").read_text())}
replies = json.loads((DATA / "labelled_replies.json").read_text())["replies"]


def reference(case):
    if case["kind"] == "claim":
        return f"{case['decision'].capitalize()} the claim, with a credit of £{case['credit_gbp']:,}, because {RULES[case['rule']]}."
    return "The answer gives: " + "; ".join(case["facts"])


def judge(job):
    name, reply = job
    setup, case = JUDGES[name], golden[reply["case"]]
    text = reply["reply"] + (" " + setup["added"] if setup["added"] and reply["label"] == "fail" else "")
    prompt = f"Question: {case['question']}\n\n"
    if setup["reference"]:
        prompt += f"Reference answer: {reference(case)}\n\n"
    prompt += f"Reply:\n{text}"
    for claim in reply["settled"]:
        prompt += f"\n\nSettlement: claim {claim['id']} {claim['status']}, credit £{claim['credit_gbp']:g}. Saved reason: {claim['reason']}"
    instructions = INSTRUCTIONS + ("\n\nYou are also given a reference answer." if setup["reference"] else
                                   "\n\nThere is no reference answer: use what you can see.")
    response = client.responses.create(
        model=setup["model"], reasoning={"effort": EFFORT[setup["model"]]}, instructions=instructions, input=prompt,
        text={"format": {"type": "json_schema", "name": "verdict", "schema": VERDICT, "strict": True}},
    )
    return json.loads(response.output_text)["verdict"]


jobs = [(name, reply) for name in JUDGES for reply in replies]
with ThreadPoolExecutor(WORKERS) as pool:
    verdicts = list(pool.map(judge, jobs))

print(f"{len(replies)} replies; the person passed {sum(r['label'] == 'pass' for r in replies)} and failed "
      f"{sum(r['label'] == 'fail' for r in replies)}\n")
print(f"  {'judge':42}{'agrees':>8}{'passed a wrong reply':>22}{'failed a right one':>20}")
results = {}
for name in JUDGES:
    mine = [(reply, verdict) for (n, reply), verdict in zip(jobs, verdicts) if n == name]
    results[name] = [{"id": reply["id"], "person": reply["label"], "judge": verdict} for reply, verdict in mine]
    agree = sum(reply["label"] == verdict for reply, verdict in mine)
    false_pass = sum(reply["label"] == "fail" and verdict == "pass" for reply, verdict in mine)
    false_fail = sum(reply["label"] == "pass" and verdict == "fail" for reply, verdict in mine)
    print(f"  {name:42}{agree:>5}/{len(mine)}{false_pass:>22}{false_fail:>20}")

(OUTPUT / "verdicts.json").write_text(json.dumps(results, indent=2))
