# Module 12 — Getting Better Results

> How do I know Claude's done it right? Carry on with your own code from [Module 11](../module-11-planning-a-project/). Make one small change, check what happened and keep one improvement to the way you work.

## Workshop

Run `pnpm slides:12` from the course root. Keep working on the same code. Each round is a short conversation about a technique, time to try it and a Q&A. Bring a result or a question, even if you're stuck. If you need a project, [Warm Wake](../module-11-planning-a-project/demo/01_warm_wake.md) includes a short handover.

1. **Choose the right test.** Leave Plan mode when you're ready to approve edits. For a bug, ask for a failing regression test. For a refactor, record the behaviour you want to preserve in a passing characterisation test. Without a test suite, record a repeatable command or user journey instead.
2. **Keep one example back.** Record existing failures before changing the application. Have Claude make one change and run the focused check, then the wider checks. Try a second example yourself that Claude hasn't seen.
3. **Get unstuck.** Interrupt a repeated attempt with Esc. Ask for a new observation. Use `/compact` to summarise useful context or save the facts and use `/clear` for a fresh conversation. Neither undoes file edits. Check `git status` and the diff before deciding what to keep.
4. **Review the diff.** Inspect new files as well as tracked changes. Give a separate subagent or session the original goal and the changes without the builder's explanation. Ask for a counterexample. Verify any concerns before asking for more edits.
5. **Keep one improvement.** A fact might belong in `CLAUDE.md`, a repeated procedure in a skill, a required behaviour in a test. Try it on another example.

**Closing Q&A:** What changed? Where did you overrule Claude? What will you use tomorrow? If the bug isn't fixed, describe what you've ruled out and ask the room what they'd try next.

Claude Code reference: [Checkpoints](https://code.claude.com/docs/en/checkpointing) · [Subagents](https://code.claude.com/docs/en/sub-agents) · [Skills](https://code.claude.com/docs/en/skills) · [Hooks](https://code.claude.com/docs/en/hooks).

---

# Optional reference — Building It Right

The material below accompanies Module 11's optional Corbel projects. It uses Cursor examples and goes further into testing, MCP tools, static analysis, dependencies and CI. You don't need to set up any of these tools for the workshop.

> Delegates carry on with the piece of work they picked and planned in Module 11: the issue finder, CT or the environment checker, the software or its MCP tools. This module is tips, each followed by something to try on your own project. An agent writes code fast and says it works, whether or not it does; what it says is a claim, and a check that ran is evidence. So: turn each **acceptance criterion** into a test, written first and seen to fail, with a different kind of test for each project. Test the **MCP tools** without a model, and the **agent** on a golden set, several times. Switch on a **formatter, linter and type checker** from day one, because the agent reads their errors and fixes them itself. Check every **package** it adds, and keep **secrets** out of the code. Put the commands and the definition of done in `AGENTS.md`, but anything a check can enforce belongs in a check: **rules ask; hooks and CI make sure**. Run the same checks in a **pipeline** that nothing merges past. Work in **small steps**, a new chat for each, and read the diff, not the summary. It ends with the common problems, each with its fix, and a show and tell.

## Learning goals

- Turn **acceptance criteria** into tests, written **first** and seen to **fail**
- Choose the right kind of test for each project: a **golden set**, **characterisation tests**, **fixture folders**
- Find tests that check nothing, with **property-based** and **mutation testing**
- Test **MCP tools** without a model, and an **agent** with **pass^k**
- Set up **formatting**, **linting** and **type checking** in Python and C#
- Spot **invented packages**, keep dependencies **locked**, and keep **secrets** out of the code
- Decide what goes in `AGENTS.md` and Cursor's **rules**, and what belongs in a **hook** or a check instead
- Run the checks in a **pipeline**, required before anything merges
- Recognise the common problems with AI-written code, and the fix for each

## The core idea

A coding agent is fast, fluent and confident. It says "done, all tests pass" in the same voice whether or not it ran them, and whether or not they test anything.

And how it feels to work with one is a poor guide. In METR's 2025 study, sixteen experienced open-source developers did 246 tasks in their own projects, some with AI tools and some without. They expected the tools to make them 24% faster, and afterwards believed they had been 20% faster. Measured, they took 19% longer. [1] The tools have improved since: METR's 2026 update says developers are probably faster now, but that its new data couldn't show it reliably, because many developers wouldn't work without AI for the comparison. [2] DORA's 2025 survey of about 5,000 people found a related pattern in teams: more AI use goes with more delivered, but also with less stable delivery. [3]

The answer isn't to trust it less and read every line. It's to give it **checks it can run itself**: tests from the acceptance criteria, a linter, a type checker, a golden set. An agent that can run the checks fixes its own mistakes before you see them, and the ones it can't fix show up red. Each tip in this module is a check, or a habit that makes checking easy.

## About the examples

Facts about products were checked on 2 December 2026. By then **Cursor had been renamed Grok Build**, after SpaceX bought it, and its documentation had moved to docs.grok.com. Its settings still live in `.cursor/`, and the features this module uses (rules, hooks, Plan and Debug modes, the browser, checkpoints, Bugbot) are all in its documentation. This module calls it Cursor, as the client does. [4]

## 1. Tests from your features

Module 11 wrote acceptance criteria as **Given / When / Then**, with real examples. Each one is a test waiting to be written. From the worked example's `features/find-similar-tickets.md`:

```python
# Given "tap payments time out since the upgrade",
# when I search with it, then CTS-1187 is in the top five.
def test_tap_payments_finds_the_contactless_bug():
    results = search("tap payments time out since the upgrade")
    assert "CTS-1187" in [r.id for r in results[:5]]
```

Name the test after what it checks, so a failure says what broke.

**Write the tests first.** Have the agent write them, run them, and show you they fail. Commit them before any code. Then ask it to make them pass without changing them. Any change to a test now shows up in the diff, where you'll see it. A test you've never seen fail hasn't been shown to check anything: it might not even run.

**Each project needs a different kind of test:**

| Project | Kind of test | What it looks like |
|---------|--------------|--------------------|
| Issue finder | A **golden set** (Module 9) | New tickets, and what each should find. It gives a score with a pass mark ("8 of 10 in the top five"), not pass or fail, because search by meaning is never perfect |
| CT | **Characterisation tests** | Run the same inputs through the old program and record its outputs. The C# must give the same outputs. A **snapshot test** library (Verify, in .NET [28]) does the recording and comparing |
| Environment checker | **Fixture folders** | One complete release folder, and others each wrong in one way: a missing applet, an out-of-date test plan, an extra file. Each must give the right report |

**Test the tests.** Agents are good at writing tests that pass. Two kinds of tool find the ones that check nothing:

- **Property-based tests** state a rule, and a library makes up hundreds of inputs to try to break it: "any folder with every file on the checklist passes the check". Hypothesis in Python; FsCheck or CsCheck in .NET. [29]
- **Mutation testing** breaks your code on purpose, one small change at a time (a `<` becomes `<=`), and runs the tests. Some test should fail. If none does, nothing checks that line. mutmut in Python; Stryker.NET in .NET. [30]

**The page.** A few **end-to-end tests** with Playwright (for Python and .NET) cover the main journeys in `UX.md`. Keep them few: they're slow, and they break when the page changes. [31] Cursor's built-in browser also lets the agent open its own page, click through it and read the console, to check its own work. [32]

**Try it on yours.** In a new chat, in Agent mode:

> Read PLAN.md and the feature files for the next step. Write one test for each acceptance criterion, named after it, with the criterion as a comment. Run them and show me they fail. Don't write the feature yet.

## 2. The tools and the agent

Part two needs checks too.

**Test the tools without a model.** An MCP tool is a function with a name, a description and inputs. Call it from a test, the way Cursor would, and check what comes back: no model, no cost, and the same answer every time. From `features/tool-search-tickets.md`:

```python
async def test_search_tickets_finds_the_bug():
    async with Client(server) as client:
        result = await client.call_tool(
            "search_tickets",
            {"text": "tap payments time out since the upgrade"},
        )
        assert "CTS-1187" in result.content[0].text
```

Here `server` is the project's `MCPServer` object itself. The Python MCP SDK's `Client` can connect to it in memory, with no subprocess and no port, so the test is quick. [15] The C# SDK, `ModelContextProtocol`, has been stable since February 2026. [16]

Check the names, descriptions and inputs too, because they're all the model reads (Module 11's playground measured the difference a description makes). Call each tool wrongly on purpose: the error should tell the model what to do instead, not show a stack trace. To try the tools by hand first, use the **MCP Inspector**, which connects to a server and lets you list and call its tools: `npx @modelcontextprotocol/inspector uv run python server.py`, with your own command to start the server after it. It needs Node.js. [17]

**Test the agent as in Module 9.** Give it a golden set of jobs: new tickets for the issue finder, release folders for the environment checker, test plans for CT. Run each several times and count **pass^k**, the share it gets right every time, because in real use it only gets one go. (pass^k comes from τ-bench, where a strong model solved under half the shop tasks once, and under a quarter all eight times. [14]) Check what it **did**, from its log, not only what it said: which tools it called, how many calls, and that nothing was written. A tool that writes anything waits for a person's yes (Module 8), and a test checks that it asks.

**Try it on yours:**

> Write tests that start our MCP server, list its tools, and call each one with the example in its feature file. Then call each one with a bad input, and check the error says what to do instead.

## 3. Static analysis

Checks that read the code without running it. Three of them, in both languages:

| | Python | C# | What it catches |
|--|--------|----|-----------------|
| **Format** | `ruff format` | `dotnet format` | Nothing, but diffs show changes in meaning, not layout |
| **Lint** | `ruff check` | the .NET analyzers | Mistakes with a known shape: unused code, swallowed errors, a mutable default |
| **Types** | ty, pyright or mypy | nullable reference types | The invented attribute and the forgotten `None`, before the code runs |

Astral's **ty** reached version 1.0 on 1 December 2026, and `uv check` now runs it; it's very new, so the examples here use pyright, which has been around for years. [18]

Switch them on strictly, from day one:

```toml
# pyproject.toml
[tool.ruff.lint]
select = ["E", "F", "B", "BLE", "UP", "I"]

[tool.pyright]
typeCheckingMode = "strict"
```

```xml
<!-- the .csproj file, inside <PropertyGroup> -->
<Nullable>enable</Nullable>
<TreatWarningsAsErrors>true</TreatWarningsAsErrors>
<AnalysisLevel>latest-recommended</AnalysisLevel>
<EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>
```

In Python, the `select` line turns on Ruff's rule groups for real errors (`E`, `F`), likely bugs (`B`), blanket `except` clauses (`BLE`), old idioms (`UP`) and import order (`I`). In C#: `Nullable` makes the compiler track which values can be `null`; `TreatWarningsAsErrors` stops the build on any warning; `AnalysisLevel` turns on the recommended set of .NET's code-analysis rules; and `EnforceCodeStyleInBuild` checks the code style in the build, not just in the editor. [19] In CI, `dotnet format --verify-no-changes` fails if anything isn't formatted. [20]

This matters more with an agent, not less. The agent reads the errors and fixes them without you. Switched on now, there's nothing to fix; switched on later, it's 500 warnings that nobody fixes.

**Architecture tests** check the shape of the code: the page mustn't reach into the database, the MCP server must go through the same search as the page. import-linter does this in Python, with rules about which of your modules may import which; ArchUnitNET does it in .NET, as ordinary tests. (NetArchTest, the other well-known one, hasn't had a release since 2021.) [21]

And the rule for this whole module: **if a rule can be a lint, make it a lint.** A line in `AGENTS.md` is a request. A lint is checked every time.

**Try it on yours:**

> Set up a formatter, a linter and a type checker for this project, strict, with the settings in the project file. Run them, and fix what they find in small commits, one kind of problem at a time. Add the commands to AGENTS.md.

## 4. Dependencies and secrets

An agent adds packages without asking, and some of them don't exist. Spracklen and colleagues had 16 models write 576,000 code samples, which named 2.23 million packages: 19.7% of them didn't exist. Commercial models invented at least 5.2% of the time, open models 21.7%. And the inventions repeat: when the same prompt was run ten times, 43% of the invented names came back every time. [5] That makes them worth registering. Publish a package under a name models keep inventing, put malware in it, and wait. Seth Larson of the Python Software Foundation named this **slopsquatting** in April 2025. [6]

**Lock it down.** Commit the lock file (`uv.lock`; `packages.lock.json` in .NET), so everyone and CI get the same versions. In .NET, set `RestorePackagesWithLockFile`, and restore with `--locked-mode` in CI so it fails if the dependencies have changed. Check for known vulnerabilities. In .NET, **NuGet Audit** does it on every restore, and for projects on .NET 10 it includes the packages your packages depend on. In Python, `pip-audit` does it, from a requirements file exported with `uv export --format requirements.txt`; uv has its own `uv audit`, still in preview. [22] Put "Ask before adding a dependency" in `AGENTS.md`, and before you agree, ask three questions: does it exist, who maintains it, and do we need it?

**Secrets.** Keys go in `.env`, and `.env` goes in `.gitignore`. A **secret scanner** looks for keys before each commit, and again in CI, because a hook can be skipped. **gitleaks** is the usual one; its README now says it's feature complete, and its author has moved on to **Betterleaks**, which works the same way. Both run as pre-commit hooks. [23] The repository can refuse a push with a key in it: **push protection**. On GitHub it's free for public repositories, and part of GitHub Secret Protection for private ones, at $19 a month for each person who has committed in the last 90 days; Azure DevOps sells the same thing for Azure Repos at the same price. [24]

**Security scanning** reads the code for known kinds of hole: injection, unsafe deserialisation, a path built from user input. GitHub's **CodeQL** handles Python and C#, and on private repositories it's part of GitHub Code Security, $30 a committer a month. **Semgrep**'s free Community Edition handles Python, but C# only up to version 7, so it misses much of modern C#. [24][25]

**Try it on yours:**

> List every dependency in this project: what we use it for, who maintains it, its licence, and whether the lock file pins it. Flag any we could do without.

## 5. Rules for the agent

Module 7 showed where the rules go: `AGENTS.md` (Cursor also reads one in any subfolder, for the files there), and Cursor's rules in `.cursor/rules/`, as `.mdc` files that apply always, to matching files, when the agent decides they're relevant, or when you mention them. [7] This section is about what to put in them. Cursor's own advice is to keep each rule under 500 lines; for a project this size, much less will do.

| Put in | Leave out |
|--------|-----------|
| The commands: tests, lint, types, run | Anything a formatter or linter enforces |
| What **done** means | What's true of every project: "write clean code" |
| What to read first, and where the plan is | Long explanations: point to the file instead |
| What it can't guess: "Ask before adding a dependency" | Secrets |
| Mistakes it has made here before | |

The worked example's `AGENTS.md` from Module 11, a few steps in, with its TODOs filled in and a new section:

```markdown
## Commands
- Tests: uv run pytest
- Lint: uv run ruff check .
- Types: uv run pyright
- Golden set: uv run python golden.py  (8 of 10 or better)

## Mistakes we've seen here
- Changed a ticket number in a test to make it pass.
- Added a library TECH.md doesn't mention.
- Caught a failed search and returned an empty list.
```

Each mistake gets a line the day it happens. (This is an example of what to write, not a record of a real run.)

**Rules ask; checks make sure.** A rule can be missed, especially deep in a long chat. A **hook** runs every time: Cursor's hooks, in `.cursor/hooks.json`, run a command at points in the agent's work, such as after each file edit (`afterFileEdit`, the place for a formatter), before each shell command (`beforeShellExecution`, which can refuse it), or when the agent stops (`stop`). [8] CI checks whatever the agent did, or said. When it makes the same mistake twice, add a check if you can, and a rule if you can't.

**Try it on yours:**

> Read AGENTS.md and the rules in .cursor/rules. Which lines could a linter, a test or a hook check instead? What mistakes have you made in this project that they should warn about? Suggest changes, but don't make them.

## 6. The pipeline

The same checks, every time, for everyone. Fast checks run early and often; slow ones run later:

| When | What | Where |
|------|------|-------|
| Every edit | Format | A Cursor hook |
| Every commit | Lint, types, secrets | pre-commit |
| Every pull request | All of it, and the golden set | CI, required to merge |
| Every release | Live evals | The release pipeline |

All of it runs again in CI, because hooks can be skipped. In GitHub Actions, for a Python project:

```yaml
on: pull_request

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: astral-sh/setup-uv@v10
      - run: uv run ruff format --check .
      - run: uv run ruff check .
      - run: uv run pyright
      - run: uv run pytest
```

Azure Pipelines is the same idea in its own YAML. The commands are the same as in `AGENTS.md`, so the agent can run locally exactly what CI runs.

**Make it count.** Make the checks **required**, so nothing merges red. On GitHub, it's a ruleset with "Require status checks to pass before merging" (on private repositories this needs a paid plan); on Azure Repos, a branch policy with **build validation** set to Required. [26] When a check fails, give the agent the failure, or the command that shows it. **AI review** of each pull request is a useful second reader: Cursor's Bugbot reviews pull requests on GitHub, GitLab, Bitbucket and Azure DevOps, and is now charged per review (Cursor gave an average of $1.00 to $1.50 a run in May 2026). [9] But it's another reader, not the approver: a person still approves. Tests of code that calls a model should replay a recorded reply, so they cost nothing and give the same answer every time; in Python, pytest-recording records the API's reply once and replays it after that. [27] The live eval, with real calls, runs before a release.

The environment checker, once it's built, belongs in the release pipeline itself.

**Try it on yours:**

> Write a CI pipeline for GitHub Actions (or Azure Pipelines) that runs the same checks as AGENTS.md on every pull request. Then add a pre-commit config for the fast ones: format, lint and secrets.

## 7. Working habits

**Small steps.** One step of `PLAN.md` per chat: the files are the memory, not the conversation. Ask for a plan first, in **Plan** mode, and read it before any code is written. Commit before each step, so undoing it is one command. (Cursor's **checkpoints** can also restore the files from the chat, but they're kept on your machine, apart from git. [10]) If the diff is too big to read, the step was too big.

**Read what it did.** Read the diff, not the summary. Ask it to explain the change, and check the explanation against the diff. Run it yourself, once, before you believe it. After two failed fixes in a row, stop: try **Debug** mode (Module 7), or start a new chat with what you've learned.

**Keep the plan true.** When a decision changes, change `TECH.md` or the feature file first, then the code. Mark steps done in `PLAN.md`, with the check that showed it. If a criterion turns out to be wrong, change it on purpose, and say why; never to make a test pass.

## 8. Common problems

Each with its fix. Some are measured. GitClear, which sells code-analysis tools, found that copied and pasted lines rose from 9.4% of changes in 2022 to 15.7% in 2026, while moved lines, a sign of code being reused and tidied, fell from 21% to 3.8%. [11] Veracode tests models on security tasks: in October 2026, AI-written code still had a security flaw in 38% of them, down from 45% in 2025. [12] And people using an AI assistant wrote less secure code than those without, while being more likely to believe it was secure. [13]

**When it checks its own work**

| Problem | Fix |
|---------|-----|
| Weakens or deletes a failing test | Commit tests before code, and read every change to a test |
| Special-cases the test input: `if ticket == "48655":` | More examples, property-based tests, and a golden set it never sees |
| Mocks everything, so the tests test the mocks | Real files and fixtures; mutation testing shows it |
| Says "done" without running anything | "Done means" in `AGENTS.md`; a hook runs the tests; CI decides |

**When it makes things up**

| Problem | Fix |
|---------|-----|
| A function or parameter that doesn't exist | Types and lint catch it before it runs |
| A package that doesn't exist | Check it exists, and who made it (section 4) |
| An old version of a library's API | Its training is out of date. Put versions in `TECH.md`, and point it at the docs |
| Success, by swallowing errors: `except Exception: return []` | Lint catches it: `BLE001` in ruff, `CA1031` in .NET |

**When it does too much**

| Problem | Fix |
|---------|-----|
| Huge diffs, and files nobody asked about | One step per chat; undo it and ask for less |
| Libraries and layers that nobody needs yet | "Ask before adding"; `TECH.md` says what's allowed |
| Copied code instead of reusing a function | Name the function to reuse; a duplication check |
| Comments that repeat the code | A rule: comments say why, not what |

**When it loses the thread**

| Problem | Fix |
|---------|-----|
| Drifts from the plan | Plan mode first; check the diff against the feature file |
| Forgets early decisions in a long chat | A new chat for each step |
| Loops on the same failing fix | Stop after two tries; Debug mode, or a new chat |
| Ignores the project's conventions | The formatter and linter enforce them; one example in the rules beats a paragraph |

**Try it on yours:**

> Review the changes since the last commit for: weakened or deleted tests, special cases for test inputs, functions or packages that don't exist, swallowed errors, copied code, and dependencies TECH.md doesn't list. Report what you find, and don't fix anything yet.

## Summary

| Section | The tip | The check |
|---------|---------|-----------|
| 1. Tests from your features | Each criterion becomes a test, written first, seen to fail | Tests, a golden set, characterisation tests, fixtures; mutation testing for the tests |
| 2. The tools and the agent | Test tools without a model, the agent several times | Tool tests, pass^k |
| 3. Static analysis | Strict from day one; if a rule can be a lint, make it one | Formatter, linter, type checker, architecture tests |
| 4. Dependencies and secrets | Check every new package; keys stay in `.env` | Lock files, vulnerability audit, gitleaks |
| 5. Rules for the agent | Commands, done, and past mistakes; nothing a check can enforce | Hooks |
| 6. The pipeline | The same checks, every time, required to merge | CI |
| 7. Working habits | Small steps, a new chat each, read the diff | You |
| 8. Common problems | Each has a fix, and most fixes are a check | All of the above |

## Sources

Checked on 2 December 2026.

1. **Becker, J., Rush, N., Barnes, E., & Rein, D. (2025). Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. METR. arXiv:2507.09089.** https://arxiv.org/abs/2507.09089
2. METR (2026). *We are Changing our Developer Productivity Experiment Design.* https://metr.org/blog/2026-02-24-uplift-update/
3. Google Cloud (2025). *Announcing the 2025 DORA report.* https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report (the report: https://dora.dev/research/2025/dora-report/)
4. Cursor, *Cursor is now a part of SpaceX*: https://cursor.com/en-US/blog/joining-spacex. Cursor's documentation now redirects to https://docs.grok.com/build/.
5. **Spracklen, J., Wijewickrama, R., Sakib, A. H. M. N., Maiti, A., Viswanath, B., & Jadliwala, M. (2025). We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs. *34th USENIX Security Symposium*, 3687–3706. arXiv:2406.10279.** https://arxiv.org/abs/2406.10279
6. Socket (2025). *Slopsquatting: how AI hallucinations are fueling a new class of supply chain attacks.* https://socket.dev/blog/slopsquatting-how-ai-hallucinations-are-fueling-a-new-class-of-supply-chain-attacks
7. Grok Build (formerly Cursor), *Rules*: https://docs.grok.com/build/agents-window/rules
8. Grok Build (formerly Cursor), *Hooks*: https://docs.grok.com/build/agents-window/hooks
9. Grok Build (formerly Cursor), *Bugbot*: https://docs.grok.com/build/agents-window/bugbot, and Cursor's pricing change of May 2026: https://cursor.com/blog/may-2026-bugbot-changes
10. Grok Build (formerly Cursor), *Agent overview* (checkpoints): https://docs.grok.com/build/agents-window/agent/overview
11. GitClear (2026). *Write-Only Mode: AI Code Quality in 2026.* https://www.gitclear.com/write_only_mode_ai_research. GitClear sells code-analysis tools.
12. Veracode (2026). *Veracode finds first meaningful gain in AI code security since 2025.* https://veracode.com/press-release/veracode-finds-first-meaningful-gain-in-ai-code-security-since-2025-as-average-pass-rate-hits-62, and the 2025 report: https://www.veracode.com/blog/genai-code-security-report/
13. **Perry, N., Srivastava, M., Kumar, D., & Boneh, D. (2023). Do Users Write More Insecure Code with AI Assistants? *Proceedings of the 2023 ACM SIGSAC Conference on Computer and Communications Security (CCS '23)*, 2785–2799. arXiv:2211.03622.** https://arxiv.org/abs/2211.03622
14. **Yao, S., Shinn, N., Razavi, P., & Narasimhan, K. (2024). τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains. arXiv:2406.12045.** https://arxiv.org/abs/2406.12045

15. MCP Python SDK, *Testing*: https://py.sdk.modelcontextprotocol.io/get-started/testing/
16. `ModelContextProtocol` on NuGet: https://www.nuget.org/packages/ModelContextProtocol
17. MCP Inspector: https://github.com/modelcontextprotocol/inspector
18. Astral, *ty 1.0*: https://astral.sh/blog/ty-1.0; pyright: https://github.com/microsoft/pyright; Ruff: https://docs.astral.sh/ruff/
19. Microsoft Learn, *Nullable*: https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/compiler-options/language#nullable; *TreatWarningsAsErrors*: https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/compiler-options/errors-warnings#treatwarningsaserrors; *Code analysis properties*: https://learn.microsoft.com/en-us/dotnet/core/project-sdk/msbuild-props#code-analysis-properties
20. Microsoft Learn, *dotnet format*: https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-format
21. import-linter: https://import-linter.readthedocs.io/; ArchUnitNET: https://github.com/TNG/ArchUnitNET; NetArchTest: https://github.com/BenMorris/NetArchTest
22. Microsoft Learn, *Locking dependencies*: https://learn.microsoft.com/en-us/nuget/consume-packages/package-references-in-project-files#locking-dependencies; *Auditing packages*: https://learn.microsoft.com/en-us/nuget/concepts/auditing-packages; pip-audit: https://github.com/pypa/pip-audit; `uv audit`: https://docs.astral.sh/uv/reference/cli/#uv-audit
23. gitleaks: https://github.com/gitleaks/gitleaks; Betterleaks: https://github.com/betterleaks/betterleaks
24. GitHub, *Security plans*: https://github.com/security/plans; Microsoft Learn, *GitHub Advanced Security for Azure DevOps billing*: https://learn.microsoft.com/en-us/azure/devops/repos/security/github-advanced-security-billing
25. Semgrep, *Community Edition languages*: https://docs.semgrep.dev/semgrep-ce-languages
26. GitHub, *Available rules for rulesets*: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets; Microsoft Learn, *Branch policies*: https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-policies
27. pytest-recording: https://github.com/kiwicom/pytest-recording, built on VCR.py: https://vcrpy.readthedocs.io/
28. Verify: https://github.com/VerifyTests/Verify
29. Hypothesis: https://hypothesis.readthedocs.io/; FsCheck: https://www.nuget.org/packages/FsCheck; CsCheck: https://github.com/AnthonyLloyd/CsCheck
30. mutmut: https://pypi.org/project/mutmut/; Stryker.NET: https://stryker-mutator.io/docs/stryker-net/getting-started/
31. Playwright: https://playwright.dev/
32. Grok Build (formerly Cursor), *Browser*: https://docs.grok.com/build/agents-window/agent/tools/browser

**Couldn't check:** the date Cursor was renamed Grok Build, Bugbot's current price per review (the $1.00 to $1.50 is Cursor's May 2026 average), the full DORA report (the finding is from Google's announcement), and whether pytest-recording records the `openai` package's calls (VCR.py's documentation says it supports the library the package now uses, but we didn't run it).
