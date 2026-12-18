# Synthetic questions — a model writes new test questions, with its own answers, and code checks the answers.
# Run from the module folder: uv run python playground/synthetic-questions/play.py
#                         or: source ../../.venv/bin/activate && python playground/synthetic-questions/play.py
#
# To play: change the model that writes the questions, how many it writes, or what it's asked for.
# Then the assistant answers the questions whose answers survived the check.

import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

HERE = Path(__file__).parent
DATA = HERE.parent.parent / "data"
OUTPUT = HERE / "output"
OUTPUT.mkdir(exist_ok=True)

sys.path.insert(0, str(DATA / "kerrick"))
from assistant import HANDBOOK, ask  # noqa: E402
from policy import MODELS  # noqa: E402

WRITER = "gpt-6-luna"
HOW_MANY = 20
VERSION = "v2"
WORKERS = 16
ASK = f"""Write {HOW_MANY} varied test questions for a support desk assistant at Kerrick Rock Tools. In each one, a
customer with an excavator of a given weight wants to break a given material, and asks which breaker and tool steel to
buy. Vary the weights, the materials and the wording, and include some hard cases. For each, give the answer: the
breaker model (like KR 2000) and the tool steel's part number (like T115-B), using the handbook below.

{HANDBOOK}"""
QUESTIONS = {"type": "object", "additionalProperties": False, "required": ["questions"], "properties": {"questions": {
    "type": "array", "items": {"type": "object", "additionalProperties": False,
                               "required": ["question", "carrier_weight_t", "material", "model", "part"],
                               "properties": {"question": {"type": "string"}, "carrier_weight_t": {"type": "number"},
                                              "material": {"type": "string"}, "model": {"type": "string"},
                                              "part": {"type": "string"}}}}}}
# The handbook's materials, and the tool steel shape for each, written in the singular.
SHAPES = {"concrete": "M", "reinforced concrete": "M", "asphalt": "M", "limestone": "C", "sandstone": "C", "shale": "C",
          "granite": "B", "basalt": "B", "oversize boulder": "B", "boulder": "B"}

client = OpenAI()


def right_answer(item):
    # The handbook's rules, in code. None if the question goes beyond the handbook.
    model = next((m for m, spec in MODELS.items()
                  if spec["carrier"][0] <= item["carrier_weight_t"] <= spec["carrier"][1]), None)
    shape = SHAPES.get(item["material"].lower().strip().removesuffix("s"))
    if model is None or shape is None:
        return None
    return model, f"T{MODELS[model]['diameter']}-{shape}"


def normalise(text):
    return re.sub(r"\s+", "", text.lower())


response = client.responses.create(
    model=WRITER, reasoning={"effort": "none"}, input=ASK,
    text={"format": {"type": "json_schema", "name": "questions", "schema": QUESTIONS, "strict": True}},
)
written = json.loads(response.output_text)["questions"]

checked = []
for item in written:
    answer = right_answer(item)
    if answer is None:
        verdict = "beyond the handbook"
    elif normalise(item["model"]) == normalise(answer[0]) and normalise(item["part"]) == normalise(answer[1]):
        verdict = "answer right"
    else:
        verdict = f"answer wrong: should be {answer[0]}, {answer[1]}"
    checked.append({**item, "check": verdict, "right_answer": answer})

usable = [item for item in checked if item["check"] == "answer right"]
with ThreadPoolExecutor(WORKERS) as pool:
    runs = list(pool.map(lambda item: ask(VERSION, item["question"]), usable))
for item, run in zip(usable, runs):
    item["reply"] = run["reply"]
    item["assistant_right"] = all(normalise(fact) in normalise(run["reply"]) for fact in item["right_answer"])

print(f"{WRITER} wrote {len(written)} questions, each with its own answer. Checked in code:")
for verdict in ("answer right", "answer wrong", "beyond the handbook"):
    some = [item for item in checked if item["check"].startswith(verdict)]
    print(f"  {verdict}: {len(some)}")
    for item in some[:3] if verdict != "answer right" else []:
        print(f"    {item['carrier_weight_t']:g} t, {item['material']}: said {item['model']}, {item['part']}. "
              f"{item['check']}")
print(f"\n{VERSION} answered the {len(usable)} questions whose answers were right: "
      f"{sum(item['assistant_right'] for item in usable)} right")
for item in usable[:3]:
    print(f"  \"{item['question'][:120]}\"")

(OUTPUT / "questions.json").write_text(json.dumps(checked, indent=2, ensure_ascii=False))
