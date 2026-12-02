export const slides = [
  {
    type: 'title',
    content: {
      title: 'Agent Engineering',
      subtitle: 'Nicholas Johnson',
      icon: 'sparkles',
    },
  },
  {
    type: 'title',
    content: {
      title: 'Module 12 — Building It Right',
      subtitle: 'Checks the agent can’t talk its way past',
      icon: 'shield',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Carry on',
      icon: 'wrench',
      points: [
        'The same project, and the same piece you picked in Module 11',
        'Short tips, then back to building',
        'Each tip ends with something to try on **yours**',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Check in',
      icon: 'users',
      points: [
        'How far has your project got?',
        'What did the agent get wrong?',
        'What did it get right that surprised you?',
        'Where are you stuck?',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: '“Done. All tests pass.”',
      icon: 'alert-triangle',
      points: [
        'An agent writes fast and **sounds sure**, whether or not it works',
        'What it says is a **claim**. A check that ran is **evidence**',
        'Give it checks it can run itself, and it fixes its own mistakes',
        'Every tip today is a check, or a habit that makes checking easy',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Feeling fast',
      icon: 'timer',
      points: [
        'Sixteen experienced developers, 246 tasks in their own open-source projects',
        'They expected AI to make them **24% faster**, and afterwards believed it had made them **20% faster**',
        'Measured: **19% slower**',
        'Tools have improved since. The lesson hasn’t: how it feels isn’t a measurement, and neither is the agent’s summary',
      ],
      credit:
        'Becker, Rush, Barnes and Rein (2025). “Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity.” METR. arXiv:2507.09089',
    },
  },

  // ---- Section 1: Tests from your features ----
  {
    type: 'title',
    content: {
      title: '1. Tests from your features',
      subtitle: 'Each acceptance criterion becomes a test',
      icon: 'test-tube',
    },
  },
  {
    type: 'code',
    content: {
      title: 'A criterion is a test',
      code: `# Given "tap payments time out since the upgrade",
# when I search with it, then CTS-1187 is in the top five.
def test_tap_payments_finds_the_contactless_bug():
    results = search("tap payments time out since the upgrade")
    assert "CTS-1187" in [r.id for r in results[:5]]`,
      highlights: [
        'From the worked example’s `features/find-similar-tickets.md`',
        'Named after what it checks, so a failure says what broke',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Tests first',
      icon: 'check-square',
      points: [
        'Have the agent write the tests first, run them, and show you they **fail**',
        'Commit them. Then: “Make these pass. Don’t change the tests.”',
        'Any change to a test now shows in the diff, where you’ll see it',
        'A test you’ve never seen fail hasn’t been shown to check anything',
      ],
    },
  },
  {
    type: 'three-way',
    content: {
      title: 'A test for each project',
      columns: [
        {
          label: 'Issue finder',
          items: [
            'A **golden set**: new tickets, and what each should find',
            'A score with a pass mark, not pass or fail (Module 9)',
          ],
        },
        {
          label: 'CT',
          items: [
            '**Characterisation tests**: the same inputs through the old and the new',
            'Record the old outputs once; the C# must match them',
            'Snapshot tests do the recording: Verify, in .NET',
          ],
        },
        {
          label: 'Environment checker',
          items: [
            '**Fixture folders**: one complete release, and others each wrong in one way',
            'A missing applet, an old test plan, an extra file',
          ],
        },
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Testing the tests',
      icon: 'flask',
      points: [
        '**Property-based tests**: state a rule, and a library tries hundreds of inputs (Hypothesis; FsCheck or CsCheck)',
        '*Any folder with every file on the checklist passes the check*',
        '**Mutation testing** breaks your code on purpose, and a test should fail. If none does, nothing checks that line (mutmut, Stryker.NET)',
        'Agents write tests that pass easily. These find the ones that check nothing',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'And the page',
      icon: 'globe',
      points: [
        '**End-to-end tests** with Playwright, for the main journeys in `UX.md`',
        'Only a few: they’re slow, and break when the page changes',
        'Cursor’s browser lets the agent open its own page and look',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it on yours',
      icon: 'rocket',
      description: `A new chat, in **Agent** mode:

*“Read PLAN.md and the feature files for the next step. Write one test for each acceptance criterion, named after it, with the criterion as a comment. Run them and show me they fail. Don’t write the feature yet.”*`,
    },
  },

  // ---- Section 2: The tools and the agent ----
  {
    type: 'title',
    content: {
      title: '2. The tools and the agent',
      subtitle: 'Part two needs checks too',
      icon: 'plug',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Test the tools without a model',
      icon: 'plug',
      points: [
        'Call each tool from a test: no model, no cost, the same answer every time',
        'Check the names, descriptions and inputs too: they’re all the model reads',
        'Call it wrongly on purpose: the error should say what to do instead',
        'Try them by hand first with the **MCP Inspector**',
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'A tool test',
      code: `async def test_search_tickets_finds_the_bug():
    async with Client(server) as client:
        result = await client.call_tool(
            "search_tickets",
            {"text": "tap payments time out since the upgrade"},
        )
        assert "CTS-1187" in result.content[0].text`,
      highlights: [
        'From `features/tool-search-tickets.md`',
        'The same kind of client Cursor uses, inside a test',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Test the agent as in Module 9',
      icon: 'bot',
      points: [
        'A golden set of jobs: new tickets, release folders, CT test plans',
        'Run each several times and count **pass^k**: right every time',
        'Check what it **did**, from its log: which tools, how many calls, nothing written',
        'Write tools wait for a person’s yes (Module 8), and a test checks it asks',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it on yours',
      icon: 'rocket',
      description: `*“Write tests that start our MCP server, list its tools, and call each one with the example in its feature file. Then call each one with a bad input, and check the error says what to do instead.”*`,
    },
  },

  // ---- Section 3: Static analysis ----
  {
    type: 'title',
    content: {
      title: '3. Static analysis',
      subtitle: 'Checks that read the code without running it',
      icon: 'search',
    },
  },
  {
    type: 'three-way',
    content: {
      title: 'Three checks, both languages',
      columns: [
        {
          label: 'Format',
          items: [
            'Python: `ruff format`',
            'C#: `dotnet format`',
            'Diffs show changes in meaning, not layout',
          ],
        },
        {
          label: 'Lint',
          items: [
            'Python: `ruff check`',
            'C#: the .NET analyzers',
            'Mistakes with a known shape: unused code, swallowed errors',
          ],
        },
        {
          label: 'Types',
          items: [
            'Python: ty, pyright or mypy',
            'C#: nullable reference types',
            'The invented attribute and the forgotten None, before it runs',
          ],
        },
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'Strict from day one',
      code: `# pyproject.toml
[tool.ruff.lint]
select = ["E", "F", "B", "BLE", "UP", "I"]

[tool.pyright]
typeCheckingMode = "strict"

<!-- the .csproj file -->
<Nullable>enable</Nullable>
<TreatWarningsAsErrors>true</TreatWarningsAsErrors>
<AnalysisLevel>latest-recommended</AnalysisLevel>
<EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>`,
      highlights: [
        'Python above, C# below: the settings live in the project, not in your editor',
        'Warnings as errors, so the agent can’t leave them for later',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'More so with an agent',
      icon: 'zap',
      points: [
        'The agent reads the errors and fixes them, without you',
        'Turn it on now: switched on later, it’s 500 warnings nobody fixes',
        '**Architecture tests**: the page mustn’t reach into the database (import-linter; ArchUnitNET)',
        '**If a rule can be a lint, make it a lint.** A line in `AGENTS.md` is only a request',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it on yours',
      icon: 'rocket',
      description: `*“Set up a formatter, a linter and a type checker for this project, strict, with the settings in the project file. Run them, and fix what they find in small commits, one kind of problem at a time. Add the commands to AGENTS.md.”*`,
    },
  },

  // ---- Section 4: Dependencies and secrets ----
  {
    type: 'title',
    content: {
      title: '4. Dependencies and secrets',
      subtitle: 'What it adds without asking',
      icon: 'package',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Packages that don’t exist',
      icon: 'alert-triangle',
      points: [
        'Code from 16 models named 2.2 million packages: **19.7%** didn’t exist',
        'About 5% from commercial models, 22% from open ones',
        'The same invented names come back: 43% turned up in all ten runs of a prompt',
        'So attackers register them, with malware inside: **slopsquatting**',
      ],
      credit:
        'Spracklen et al. (2025). “We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs.” USENIX Security 2025. arXiv:2406.10279',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Lock it down',
      icon: 'lock',
      points: [
        'Commit the lock file: `uv.lock`, `packages.lock.json`',
        'Check for known vulnerabilities: `pip-audit`; in .NET, NuGet Audit runs on every restore',
        'In `AGENTS.md`: “Ask before adding a dependency”',
        'Before you agree: does it exist, who maintains it, do we need it?',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Secrets and security',
      icon: 'key',
      points: [
        'Keys in `.env`, and `.env` in `.gitignore`',
        'A secret scanner before each commit, and again in CI: gitleaks, or its successor Betterleaks',
        'Push protection on the repository: GitHub or Azure DevOps, $19 a committer a month on private repos',
        'Security scanning, such as CodeQL: AI-written code still had a flaw in **38%** of Veracode’s tests',
      ],
      credit:
        'Veracode (October 2026). GenAI code security update: average pass rate 62% across 18 models',
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it on yours',
      icon: 'rocket',
      description: `*“List every dependency in this project: what we use it for, who maintains it, its licence, and whether the lock file pins it. Flag any we could do without.”*`,
    },
  },

  // ---- Section 5: Rules for the agent ----
  {
    type: 'title',
    content: {
      title: '5. Rules for the agent',
      subtitle: 'What to tell it, and what to check instead',
      icon: 'book-open',
    },
  },
  {
    type: 'comparison',
    content: {
      title: 'AGENTS.md and Cursor rules',
      left: {
        label: 'Put in',
        items: [
          'The commands: tests, lint, types, run',
          'What **done** means',
          'What to read first, and where the plan is',
          'What it can’t guess: “Ask before adding a dependency”',
          'Mistakes it has made here before',
        ],
      },
      right: {
        label: 'Leave out',
        items: [
          'Anything a formatter or linter enforces',
          'What’s true of every project: “write clean code”',
          'Long explanations: point to the file instead',
          'Secrets',
        ],
      },
    },
  },
  {
    type: 'code',
    content: {
      title: 'AGENTS.md, a few steps in',
      code: `## Commands
- Tests: uv run pytest
- Lint: uv run ruff check .
- Types: uv run pyright
- Golden set: uv run python golden.py  (8 of 10 or better)

## Mistakes we've seen here
- Changed a ticket number in a test to make it pass.
- Added a library TECH.md doesn't mention.
- Caught a failed search and returned an empty list.`,
      highlights: [
        'The worked example’s `AGENTS.md`, with its TODOs filled in',
        'Each mistake gets a line the day it happens',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Rules ask; checks make sure',
      icon: 'shield',
      points: [
        'A rule can be missed, especially deep in a long chat',
        '**Hooks** run every time: a formatter after each edit, a check before each shell command',
        'CI checks whatever the agent did, or said',
        'The same mistake twice? A check if you can, a rule if you can’t',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it on yours',
      icon: 'rocket',
      description: `*“Read AGENTS.md and the rules in .cursor/rules. Which lines could a linter, a test or a hook check instead? What mistakes have you made in this project that they should warn about? Suggest changes, but don't make them.”*`,
    },
  },

  // ---- Section 6: The pipeline ----
  {
    type: 'title',
    content: {
      title: '6. The pipeline',
      subtitle: 'The same checks, every time, for everyone',
      icon: 'git-branch',
    },
  },
  {
    type: 'code',
    content: {
      title: 'When each check runs',
      code: `Every edit      format                   a Cursor hook
Every commit    lint, types, secrets     pre-commit
Every PR        all of it, golden set    CI, required to merge
Every release   live evals               the release pipeline`,
      highlights: [
        'Fast checks early, slow ones later',
        'All of it again in CI: hooks can be skipped',
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'On every pull request',
      code: `on: pull_request

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: astral-sh/setup-uv@v10
      - run: uv run ruff format --check .
      - run: uv run ruff check .
      - run: uv run pyright
      - run: uv run pytest`,
      highlights: [
        'GitHub Actions. Azure Pipelines is the same idea in its own YAML',
        'The same commands as `AGENTS.md`',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Make it count',
      icon: 'lock',
      points: [
        '**Required** to merge: nothing goes in red (GitHub rulesets; Azure Repos branch policies)',
        'Give the agent the failure, or the command that shows it',
        'AI review of each pull request (Bugbot, on GitHub or Azure DevOps): another reader, not the approver',
        'Tests of model calls replay recorded replies: no cost, the same answer',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it on yours',
      icon: 'rocket',
      description: `*“Write a CI pipeline for GitHub Actions (or Azure Pipelines) that runs the same checks as AGENTS.md on every pull request. Then add a pre-commit config for the fast ones: format, lint and secrets.”*`,
    },
  },

  // ---- Section 7: Working habits ----
  {
    type: 'title',
    content: {
      title: '7. Working habits',
      subtitle: 'Small steps you can check',
      icon: 'clock',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Small steps',
      icon: 'layers',
      points: [
        'One step of `PLAN.md` per chat: the files are the memory',
        '**Plan** mode first, and read the plan before any code',
        'Commit before each step, so undoing it is one command',
        'If the diff is too big to read, the step was too big',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Read what it did',
      icon: 'eye',
      points: [
        'Read the **diff**, not the summary',
        'Ask it to explain the change, and check the explanation against the diff',
        'Run it yourself, once, before you believe it',
        'Two failed fixes in a row? Stop. **Debug** mode, or a new chat with what you’ve learned',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Keep the plan true',
      icon: 'file-text',
      points: [
        'A decision changed? Change `TECH.md` or the feature file first, then the code',
        'Mark steps done in `PLAN.md`, with the check that showed it',
        'A criterion was wrong? Change it on purpose, never to make a test pass',
      ],
    },
  },

  // ---- Section 8: Common problems ----
  {
    type: 'title',
    content: {
      title: '8. Common problems',
      subtitle: 'And what to do about each',
      icon: 'warning',
    },
  },
  {
    type: 'cards',
    content: {
      title: 'When it checks its own work',
      cards: [
        {
          heading: 'Weakens a failing test',
          points: ['Commit tests before code', 'Read every change to a test'],
        },
        {
          heading: 'Special-cases the test',
          points: [
            '`if ticket == "48655":`',
            'More examples, and a golden set it never sees',
          ],
        },
        {
          heading: 'Mocks everything',
          points: [
            'The tests test the mocks',
            'Real files and fixtures; mutation testing',
          ],
        },
        {
          heading: 'Says “done” without running it',
          points: ['“Done means” in `AGENTS.md`', 'A hook runs the tests; CI decides'],
        },
      ],
    },
  },
  {
    type: 'cards',
    content: {
      title: 'When it makes things up',
      cards: [
        {
          heading: 'A function or parameter',
          points: ['Types and lint catch it', 'Before it runs'],
        },
        {
          heading: 'A package',
          points: ['Check it exists, and who made it', 'Section 4'],
        },
        {
          heading: 'An old version of a library',
          points: [
            'Its training is out of date',
            'Versions in `TECH.md`; point it at the docs',
          ],
        },
        {
          heading: 'Success, by swallowing errors',
          points: [
            '`except Exception: return []`',
            'Lint catches it: BLE001 in ruff, CA1031 in .NET',
          ],
        },
      ],
    },
  },
  {
    type: 'cards',
    content: {
      title: 'When it does too much',
      cards: [
        {
          heading: 'Huge diffs',
          points: ['Files nobody asked about', 'One step per chat; undo and narrow it'],
        },
        {
          heading: 'Libraries and layers',
          points: [
            'That nobody needs yet',
            '“Ask before adding”; `TECH.md` says what’s allowed',
          ],
        },
        {
          heading: 'Copied code',
          points: [
            'Instead of reusing a function',
            'Name the function to reuse; a duplication check',
          ],
        },
        {
          heading: 'Comments that repeat the code',
          points: ['`# increment i`', 'Rule: comments say why, not what'],
        },
      ],
    },
  },
  {
    type: 'cards',
    content: {
      title: 'When it loses the thread',
      cards: [
        {
          heading: 'Drifts from the plan',
          points: ['Plan mode first', 'Check the diff against the feature file'],
        },
        {
          heading: 'Forgets in a long chat',
          points: ['Early decisions fade', 'A new chat for each step'],
        },
        {
          heading: 'Loops on the same fix',
          points: ['Stop after two tries', 'Debug mode, or a new chat'],
        },
        {
          heading: 'Ignores your conventions',
          points: [
            'The formatter and linter enforce them',
            'One example in the rules beats a paragraph',
          ],
        },
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it on yours',
      icon: 'rocket',
      description: `*“Review the changes since the last commit for: weakened or deleted tests, special cases for test inputs, functions or packages that don't exist, swallowed errors, copied code, and dependencies TECH.md doesn't list. Report what you find, and don't fix anything yet.”*`,
    },
  },

  // ---- Wrap-up ----
  {
    type: 'title',
    content: {
      title: 'Wrap-up',
      subtitle: 'Checks the agent can’t talk its way past',
      icon: 'check-circle',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'What we learned',
      icon: 'check-circle',
      points: [
        'Each acceptance criterion becomes a test, seen to fail first',
        'Test the tools without a model, and the agent on a golden set, several times',
        'Format, lint and types from day one; if a rule can be a lint, make it one',
        'Check every new package, and keep keys out of the code',
        'Rules ask; hooks and CI make sure',
        'Small steps, a new chat for each, and read the diff',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Show and tell',
      subtitle: 'What it does, and how you know it works',
      icon: 'party-popper',
    },
  },
];
