# Tool descriptions — the same twelve questions, with the issue finder's tools described well and described lazily.
# Run from the module folder: uv run python playground/tool-descriptions/play.py
#                         or: source ../../.venv/bin/activate && python playground/tool-descriptions/play.py
#
# To play: add a set to TOOL_SETS (wrong descriptions, two tools that overlap, no descriptions at all),
# or add questions to QUESTIONS. The model only sees the tools; nothing runs.

import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

HERE = Path(__file__).parent
OUTPUT = HERE / "output"
OUTPUT.mkdir(exist_ok=True)

MODEL = "gpt-6-luna"
INSTRUCTIONS = "You help Corbel Test Systems' support team. Use a tool when one fits. Otherwise, answer directly."


def tool(name, description, properties):
    return {
        "type": "function",
        "name": name,
        "description": description,
        "parameters": {"type": "object", "properties": properties, "required": list(properties)},
    }


# Each set has the same three jobs: search, get and areas. Only the names and descriptions change.
TOOL_SETS = {
    "described": {
        "search": tool(
            "search_tickets",
            "Find Corbel support tickets and Jira work items about the same problem as some text, by meaning, "
            "not by words. Use it to answer 'have we seen this before?'",
            {"text": {"type": "string", "description": "A problem, described in any words"}},
        ),
        "get": tool(
            "get_ticket",
            "Read one ticket or work item in full: its description, comments, status, versions and links.",
            {"id": {"type": "string", "description": "A Zendesk number like 48655 or a Jira key like CTS-1187"}},
        ),
        "areas": tool(
            "list_problem_areas",
            "List the problems that keep coming back, with how many tickets each caused, by month.",
            {"since": {"type": "string", "description": "A date"}, "until": {"type": "string", "description": "A date"}},
        ),
    },
    "lazy": {
        "search": tool("search", "Search.", {"q": {"type": "string"}}),
        "get": tool("get", "Get.", {"id": {"type": "string"}}),
        "areas": tool("areas", "Areas.", {"start": {"type": "string"}, "end": {"type": "string"}}),
    },
}

# Each question, and the job that should answer it. None means no tool should be used.
QUESTIONS = [
    ("Have we seen tap payments time out after an upgrade before?", "search"),
    ("A customer says LIC-17 after Windows updates. Anything like that?", "search"),
    ("Is there a known issue with Polish letters in the PDF report?", "search"),
    ("Has anyone else had cards fail to load with 6A80?", "search"),
    ("What workaround did CTS-1187 give?", "get"),
    ("Show me the whole thread for 48433.", "get"),
    ("Who raised ticket 48655, and when?", "get"),
    ("What kept going wrong in October?", "areas"),
    ("Which problems caused the most tickets this quarter?", "areas"),
    ("Is the licence problem getting better or worse since July?", "areas"),
    ("What does ICC stand for?", None),
    ("Write a polite reply saying we're looking into it.", None),
]


def first_tool(tools, question):
    response = OpenAI().responses.create(
        model=MODEL,
        reasoning={"effort": "none"},
        instructions=INSTRUCTIONS,
        input=question,
        tools=list(tools.values()),
    )
    calls = [item for item in response.output if item.type == "function_call"]
    if not calls:
        return None, None
    job = next(job for job, t in tools.items() if t["name"] == calls[0].name)
    return job, calls[0].arguments


results = []
with ThreadPoolExecutor(max_workers=8) as pool:
    for set_name, tools in TOOL_SETS.items():
        picks = list(pool.map(lambda q: first_tool(tools, q[0]), QUESTIONS))
        for (question, expected), (job, arguments) in zip(QUESTIONS, picks):
            results.append(
                {"set": set_name, "question": question, "expected": expected, "chose": job, "arguments": arguments}
            )

print(f"{'Question':<66} {'Should use':<11} " + " ".join(f"{name:<11}" for name in TOOL_SETS))
for question, expected in QUESTIONS:
    row = [r for r in results if r["question"] == question]
    picks = " ".join(f"{(r['chose'] or 'none') + ('' if r['chose'] == expected else ' ✗'):<11}" for r in row)
    print(f"{question:<66} {expected or 'none':<11} {picks}")

print()
for set_name in TOOL_SETS:
    right = sum(1 for r in results if r["set"] == set_name and r["chose"] == r["expected"])
    print(f"{set_name}: {right} of {len(QUESTIONS)} right")

(OUTPUT / "choices.json").write_text(json.dumps(results, indent=2), encoding="utf-8")
