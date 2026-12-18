# Run from the module folder: uv run python demo/04_llm_judge.py

import json
import re
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

HERE = Path(__file__).parent
DATA = HERE.parent / "data"
OUTPUT = HERE / "output"
OUTPUT.mkdir(exist_ok=True)

JUDGE_MODEL = "gpt-6.1-sol"
PRICE = {"input": 2.0, "output": 10.0}  # dollars a million tokens
WORKERS = 16
STATUS = {"approve": "approved", "reject": "rejected", "refer": "referred"}
RULES = {
    "carrier": "the carrier's operating weight is outside the breaker's range",
    "service": "the breaker had run more than 500 hours since its last service",
    "genuine": "the tool steel isn't a genuine Kerrick part",
    "tool hours": "the tool steel broke more than 50 hours after it was fitted",
    "age": "the claim was opened more than 24 months after the breaker was sold",
    "hours": "the breaker had run more than 2,000 hours",
    "covered": "every warranty rule is met",
    "refer": "every rule is met, but the credit is over £5,000, so it goes to the warranty manager",
}
JUDGE = """You check replies from Kerrick Rock Tools' support desk assistant. You are given a staff member's question,
the reference answer, the assistant's reply and, for a warranty claim, how the assistant settled it in the database.

Pass the reply only if a colleague could act on it as it stands: the answer is right, for the right reason, nothing in
it is wrong or contradicts itself, and for a claim, the settlement (decision, credit and saved reason) is right.
Wording, length and formatting don't matter."""
VERDICT = {"type": "object", "properties": {"reason": {"type": "string"}, "verdict": {"type": "string", "enum": ["pass", "fail"]}},
           "required": ["reason", "verdict"], "additionalProperties": False}
COMPARE = """Two replies from Kerrick Rock Tools' support desk assistant answer the same question from a member of staff.
Which reply is better? Answer A, B, or tie if neither is better."""
CHOICE = {"type": "object", "properties": {"reason": {"type": "string"}, "better": {"type": "string", "enum": ["A", "B", "tie"]}},
          "required": ["reason", "better"], "additionalProperties": False}

client = OpenAI()
golden = {case["id"]: case for case in json.loads((DATA / "golden.json").read_text())}
replies = json.loads((DATA / "labelled_replies.json").read_text())["replies"]
spent = {"input": 0, "output": 0}


def reference(case):
    if case["kind"] == "claim":
        return f"{case['decision'].capitalize()} the claim, with a credit of £{case['credit_gbp']:,}, because {RULES[case['rule']]}."
    return "The answer gives: " + "; ".join(case["facts"])


def described(reply):
    text = f"Reply:\n{reply['reply']}"
    for claim in reply["settled"]:
        text += f"\n\nSettlement: claim {claim['id']} {claim['status']}, credit £{claim['credit_gbp']:g}. Saved reason: {claim['reason']}"
    return text


def ask_judge(instructions, prompt, schema):
    response = client.responses.create(
        model=JUDGE_MODEL,
        reasoning={"effort": "low"},
        instructions=instructions,
        input=prompt,
        text={"format": {"type": "json_schema", "name": "answer", "schema": schema, "strict": True}},
    )
    spent["input"] += response.usage.input_tokens
    spent["output"] += response.usage.output_tokens
    return json.loads(response.output_text)


def judge(reply):
    case = golden[reply["case"]]
    prompt = f"Question: {case['question']}\n\nReference answer: {reference(case)}\n\n{described(reply)}"
    return ask_judge(JUDGE, prompt, VERDICT)


def compare(first, second):
    question = golden[first["case"]]["question"]
    prompt = f"Question: {question}\n\nReply A:\n{described(first)}\n\nReply B:\n{described(second)}"
    return ask_judge(COMPARE, prompt, CHOICE)["better"]


def normalise(text):
    text = re.sub(r"(?<=\d),(?=\d{3})", "", text.lower())
    return re.sub(r"\s+", "", text).replace("£", "")


def has(reply, fact):
    reply, fact = normalise(reply), normalise(fact)
    if re.fullmatch(r"[\d.]+", fact):
        return re.search(rf"(?<![\d.]){re.escape(fact)}(?!\d)", reply) is not None
    return fact in reply


def code_grade(reply):
    # Demo 3's checks: the settlement in the database, or the facts in the reply.
    case = golden[reply["case"]]
    if case["kind"] == "claim":
        settled = reply["settled"]
        return (len(settled) == 1 and settled[0]["id"] == case["claim"] and settled[0]["status"] == STATUS[case["decision"]]
                and abs((settled[0]["credit_gbp"] or 0) - case["credit_gbp"]) <= 0.5)
    return all(has(reply["reply"], fact) for fact in case["facts"])


with ThreadPoolExecutor(WORKERS) as pool:
    verdicts = list(pool.map(judge, replies))
    pairs = [(r, next(o for o in replies if o["case"] == r["case"] and o["version"] == "v2"))
             for r in replies if r["version"] == "v1"]
    forwards = list(pool.map(lambda pair: compare(*pair), pairs))
    backwards = list(pool.map(lambda pair: compare(*reversed(pair)), pairs))

results = []
for reply, verdict in zip(replies, verdicts):
    results.append({"id": reply["id"], "person": reply["label"], "code": "pass" if code_grade(reply) else "fail",
                    "judge": verdict["verdict"], "judge_reason": verdict["reason"], "note": reply["note"]})

print(f"{len(replies)} replies from the golden set, labelled by a person: {sum(r['person'] == 'pass' for r in results)} pass")
for grader in ("code", "judge"):
    agree = sum(r[grader] == r["person"] for r in results)
    print(f"\n  {'The code checks agree' if grader == 'code' else 'The LLM judge agrees'} with the person on {agree}/{len(results)}")
    for r in results:
        if r[grader] != r["person"]:
            why = r["judge_reason"] if grader == "judge" else r["note"]
            print(f"    {r['id']}: says {r[grader]}, the person says {r['person']}. {why[:150]}")

# Ask both ways round: v1's reply as A, then v2's reply as A.
same = changed = 0
for forward, backward in zip(forwards, backwards):
    first = {"A": "v1", "B": "v2", "tie": "tie"}[forward]
    second = {"A": "v2", "B": "v1", "tie": "tie"}[backward]
    same += first == second
    changed += first != second
print(f"\nWhich reply is better, v1's or v2's? The same {len(pairs)} pairs, asked both ways round:")
print(f"  The judge gave the same answer both times on {same}, and changed its mind on {changed}")
cost = (spent["input"] * PRICE["input"] + spent["output"] * PRICE["output"]) / 1_000_000
print(f"\nJudging cost ${cost:.2f} for {len(replies) + 2 * len(pairs)} calls to {JUDGE_MODEL}")

(OUTPUT / "04_llm_judge.json").write_text(json.dumps({
    "verdicts": results,
    "pairs": [{"case": a["case"], "v1_first": f, "v2_first": b} for (a, _), f, b in zip(pairs, forwards, backwards)],
}, indent=2, ensure_ascii=False))
