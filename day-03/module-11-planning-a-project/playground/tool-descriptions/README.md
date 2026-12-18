# Tool descriptions

In section 4 we wrote the issue finder's three tools for their other user, the model. Here you'll find out how much that matters. The script gives a model the same three tools twice, once described as in `UX.md` and once described the way a hurried developer might (`search`: "Search."), and asks it twelve questions. It checks which tool the model reaches for. Nothing runs: the tools are only offered.

From the module folder (`day-three/module-11-planning-a-project`):

```bash
uv run python playground/tool-descriptions/play.py
```

Or without `uv`:

```bash
source ../../.venv/bin/activate
python playground/tool-descriptions/play.py
```

It needs `OPENAI_API_KEY` in `.env` at the repo root, and makes 24 calls to gpt-6-luna.

## What it shows

When a model chooses a tool, it has the tool's name, its description and its inputs, and nothing else. It can't see your code or ask what you meant. With good descriptions it chose the right tool, or none, for all twelve questions. With lazy ones it fell back on `search` for almost everything, including "What does ICC stand for?", which needed no tool at all. Questions that sound like searching still worked; questions about one ticket, or about trends, didn't.

```text
Question                                                           Should use  described   lazy
Have we seen tap payments time out after an upgrade before?        search      search      search
A customer says LIC-17 after Windows updates. Anything like that?  search      search      search
Is there a known issue with Polish letters in the PDF report?      search      search      search
Has anyone else had cards fail to load with 6A80?                  search      search      search
What workaround did CTS-1187 give?                                 get         get         search ✗
Show me the whole thread for 48433.                                get         get         search ✗
Who raised ticket 48655, and when?                                 get         get         search ✗
What kept going wrong in October?                                  areas       areas       search ✗
Which problems caused the most tickets this quarter?               areas       areas       search ✗
Is the licence problem getting better or worse since July?         areas       areas       search ✗
What does ICC stand for?                                           none        none        search ✗
Write a polite reply saying we're looking into it.                 none        none        none

described: 12 of 12 right
lazy: 5 of 12 right
```

The same result came back on a second run. Each choice, with the arguments the model wanted to pass, is in `output/choices.json`.

## Try this

1. Look at the arguments in `output/choices.json` for the lazy set. What did it put in `q` for "What workaround did CTS-1187 give?"
2. Give the lazy tools good **names** but keep the one-word descriptions (`get_ticket`: "Get."). How much do names alone carry?
3. Add a set where two tools overlap: `search_tickets` and `find_similar`, both described as searching tickets. Which does it pick, and is it consistent?
4. Add five questions of your own, the way your team would really ask them, including two that need no tool.
5. Run it three times. Does any question change its tool? Those are the ones to fix first.
6. Put all four of the issue finder's later tools in (add one for the agent's drafts). Do more tools make the choices worse?

## Questions

For discussion. There are no right answers.

- The lazy set still got every "have we seen this?" question right. Would you have found its problem by trying it yourself?
- Tool descriptions are prompts. Who should review them: the developer who wrote the tool, or someone who knows how people will ask?
- A model that calls `search` when it should call nothing costs a little. When would a wrong tool choice cost more than that?
- If a vendor's MCP server has 52 tools, who checks that their descriptions don't send your questions to the wrong one?

## Further reading

- **Anthropic (2025). *Writing effective tools for agents — with agents.*** https://www.anthropic.com/engineering/writing-tools-for-agents. The section on prompt-engineering tool descriptions is what this script measures.
