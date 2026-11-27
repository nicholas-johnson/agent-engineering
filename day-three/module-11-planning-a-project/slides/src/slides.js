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
      title: 'Module 11 — Planning a Project',
      subtitle: 'Decide what to build before an agent builds it',
      icon: 'map',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Code is cheap now',
      icon: 'zap',
      points: [
        'An agent writes code faster than anyone can read it',
        'It can’t decide **what** to build: who it’s for, what counts as working, what’s out of scope',
        'If nobody decides, it decides by **guessing**, fluently',
        'Building the wrong thing is the slow part',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'The Scenario',
      icon: 'question',
      description: `**Corbel Test Systems** makes the **Corbel Test Suite**: software that payment terminal makers use to test their terminals against the card schemes' test plans.

Each release ships with **card applets**, **ICC documents** and **test plans**. Customers raise tickets in **Zendesk**; engineers track bugs in **Jira**.

It has three projects on its list. All made up, but close to home.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Planning goes into files',
      icon: 'file-text',
      points: [
        'Each step writes a short **Markdown** file in the project’s folder',
        'The agent **drafts**; you **decide**',
        'Every later step reads them, and so does the agent that builds it',
        'They’re the project’s memory, written so the work can be **checked** against them',
      ],
    },
  },

  // ---- Section 1: Three projects ----
  {
    type: 'title',
    content: {
      title: '1. Three projects',
      subtitle: 'What they asked for',
      icon: 'clipboard-list',
    },
  },
  {
    type: 'description',
    content: {
      title: 'The issue finder',
      icon: 'search',
      description: `*"Our Jira and Zendesk both have a search box, and the search on both is horrendous."*

When a ticket comes in: **have we seen this before**, and what fixed it?

And which problems **keep coming back**, so we can target them?`,
    },
  },
  {
    type: 'description',
    content: {
      title: 'CT',
      icon: 'code',
      description: `Internal software that **tests card transactions**. It works, but it's *"written in old code and in desperate need of a refresh"*: a **refactor into C#**.

On the to-do list for years, because a developer would have to **decode** the old code before they could start.

*The one that would win the most brownie points.*`,
    },
  },
  {
    type: 'description',
    content: {
      title: 'The environment checker',
      icon: 'check-square',
      description: `Before each release is packaged, the test team works through a **checklist**: is every updatable file there? Card applets, ICC documents, test plans...

*"A very manual check at the moment."*

Automating it would be a massive time saver.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Each in two parts',
      icon: 'layers',
      points: [
        '**The software** itself',
        '**MCP tools** to inspect it or drive it, from Cursor, ChatGPT or an agent',
        'Maybe an **agent** that uses those tools',
        'Both parts planned now, both checked in Module 12',
      ],
    },
  },
  {
    type: 'cards',
    content: {
      title: 'What kind of thing is it?',
      cards: [
        {
          heading: 'Plain code',
          points: [
            'The same answer every time',
            'Rules you can write down',
            '*Is every file on the list in the folder?*',
          ],
        },
        {
          heading: 'One model call',
          points: ['Reads or writes text where rules can’t', '*Summarise this ticket*'],
        },
        {
          heading: 'Retrieval',
          points: [
            'Finds material by meaning, then answers from it',
            'Modules 5 and 6',
            '*Tickets about the same problem*',
          ],
        },
        {
          heading: 'An agent',
          points: [
            'Decides its own steps, with tools, in a loop',
            'Module 3',
            '*Search, read, draft a note*',
          ],
        },
      ],
    },
  },
  {
    type: 'three-way',
    content: {
      title: 'Three requests, three answers',
      columns: [
        {
          label: 'Issue finder',
          items: [
            '**Retrieval**, plus one model call per ticket',
            'Part two: tools, and an agent that drafts notes',
          ],
        },
        {
          label: 'CT',
          items: [
            '**Plain code**: a port to C#',
            'AI helps **write** it; the product calls no model',
            'Part two: tools to run tests; an agent that compares old and new',
          ],
        },
        {
          label: 'Environment checker',
          items: [
            '**Plain code**',
            'The check itself never needs a model',
            'Part two: tools, and an agent that drafts the chase list',
          ],
        },
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Takeaway',
      icon: 'lightbulb',
      points: [
        'Decide **what kind of thing** it is before planning how to build it',
        'Most of a project is plain code, even when it’s an “AI project”',
        'And ask whether you could **buy** it: section 3 finds out',
      ],
    },
  },

  // ---- Section 2: The brief ----
  {
    type: 'title',
    content: {
      title: '2. The brief',
      subtitle: 'One page, from an interview',
      icon: 'file-text',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'One page',
      icon: 'file-text',
      points: [
        'The problem, and **who it’s for**',
        'What they do **today**',
        'What **success** looks like, and how we’d measure it',
        'Part two, **out of scope**, and **open questions**',
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'The agent interviews you',
      code: `Read REQUEST.md. Interview me so you can write BRIEF.md.
Ask one question at a time and wait for my answer.
Cover who will use it, what they do today, what a good
result looks like and how we'd measure it, what's out of
scope, and part two, the MCP tools and the agent.
Don't suggest any technology yet.`,
      highlights: [
        'The **facts** come from the business; the **questions** come from the model',
        '“One at a time”: otherwise you get a form with twelve questions',
        '“No technology yet”: or it’ll pick some',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — The brief',
      subtitle: 'Switch to Cursor: demo/02_the_brief.md',
      icon: 'rocket',
    },
  },
  {
    type: 'code',
    content: {
      title: 'What success looks like',
      code: `- For a new ticket that repeats an old problem, the
  earlier ticket with the cause and fix is in the top
  five results, for at least 8 of 10 such tickets.
- Finding it takes under a minute, from the ticket number.
- When nothing similar exists, it says so, rather than
  showing five weak matches.
- A monthly list of problem areas that the engineering
  lead agrees with.`,
      highlights: [
        'From the worked example: `example/issue-finder/BRIEF.md`',
        '“8 of 10” is a test. It needs a **golden set** (Module 9)',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Takeaway',
      icon: 'lightbulb',
      points: [
        'Anything in the brief that you didn’t say is a **question**, not a fact',
        '**Open questions** is the most useful section: each has an owner outside the room',
        'Can ticket text go to OpenAI? It holds customers’ names and logs',
      ],
    },
  },

  // ---- Section 3: Research ----
  {
    type: 'title',
    content: {
      title: '3. Research',
      subtitle: 'What we have, what exists, what we could buy',
      icon: 'book-open',
    },
  },
  {
    type: 'three-way',
    content: {
      title: 'Three kinds of research',
      columns: [
        {
          label: 'What we have',
          items: [
            'The data: its fields and its quirks',
            'The tools we already use',
            'For CT: **the old code**',
          ],
        },
        {
          label: 'What exists',
          items: ['The APIs', 'Official MCP servers', 'What they cost, and their limits'],
        },
        {
          label: 'What we could buy',
          items: [
            'Products that do part of the job',
            'Their prices',
            'Before anyone is attached to building it',
          ],
        },
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — Try what we have',
      subtitle: 'Switch to terminal: python demo/03_try_the_search.py',
      icon: 'rocket',
    },
  },
  {
    type: 'code',
    content: {
      title: 'The search we have',
      code: `New ticket #48655: Contactless tests failing after update

Search: contactless tests failing after update  (28 results)
  #48362    Tap transactions all failing since 8.4
  CTS-1181  Export test results to CSV/Excel
  CTS-1184  Test plans for the 2027 contactless limit rules
  #48031    Activation error LIC-17 after Windows patch
  #48203    Export contactless results to Excel?

Search: "card not detected"  (2 results)
  CTS-1186  Contact reader: 'Card not detected' should ...
  #48291    Card not detected in reader

The fix is in CTS-1187: CL: poll timeout from rig profile ...
  contactless tests failing after update: 13 of 28
  "card not detected": not found`,
      highlights: [
        '28 of 36 tickets share a word; the bug with the fix is **13th**',
        'The error message finds **dirty contact readers**: same words, different problem',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — Research',
      subtitle: 'Switch to Cursor: demo/03_research.md',
      icon: 'rocket',
    },
  },
  {
    type: 'cards',
    content: {
      title: 'What the research found',
      cards: [
        {
          heading: 'In the data',
          points: [
            'Jira’s export repeats the `Comment` column',
            'Links go Jira → Zendesk only',
            '3 of 5 contactless tickets aren’t linked to the bug',
          ],
        },
        {
          heading: 'The APIs',
          points: [
            'Jira: `/rest/api/3/search/jql`; the old endpoint returns 410',
            'Zendesk’s incremental export has **no comments**',
          ],
        },
        {
          heading: 'MCP servers',
          points: [
            'Atlassian Rovo MCP: generally available, works with Cursor',
            'Zendesk Bridge: early access; Cursor not listed',
          ],
        },
        {
          heading: 'To buy',
          points: [
            'Zendesk Copilot: similar tickets “in different words”, **£40** an agent a month',
            'Nothing joins Jira to Zendesk',
          ],
        },
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Takeaway',
      icon: 'lightbulb',
      points: [
        'Try what you have first: it’s the baseline, and the reason for the project',
        'A fact without a **source and a date** is a guess. Checked on 27 November 2026',
        'Open two of the links yourself. Agents summarise confidently, and sometimes wrongly',
      ],
    },
  },

  // ---- Section 4: UX ----
  {
    type: 'title',
    content: {
      title: '4. UX',
      subtitle: 'Who uses it, where, and how',
      icon: 'users',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Where does it live?',
      icon: 'map',
      points: [
        'A **Zendesk sidebar**: the ticket is already open, but it needs a Zendesk app and an admin',
        'A **web page**: needs nothing from anyone',
        'The **team chat**, **Cursor** or **ChatGPT**, through the tools',
        'A UX decision that changes the **technology**',
      ],
    },
  },
  {
    type: 'comparison',
    content: {
      title: 'The journeys people forget',
      left: {
        label: 'It finds nothing',
        items: [
          'Five results always look equally confident',
          'Show **one** weak result, labelled as weak',
          'Or say “nothing similar”',
        ],
      },
      right: {
        label: 'It’s wrong',
        items: [
          'A **Not the same** button on every result',
          'Saved with the ticket numbers',
          'Each mistake becomes a **test**',
        ],
      },
    },
  },
  {
    type: 'code',
    content: {
      title: 'The model is a user too',
      code: `search_tickets
  Find Corbel support tickets and Jira work items about the
  same problem as some text, by meaning, not by words. Use it
  to answer "have we seen this before?"

get_ticket
  Read one ticket or work item in full: its description,
  comments, status, versions and links

list_problem_areas
  List the problems that keep coming back, with how many
  tickets each caused, by month`,
      highlights: [
        'When it chooses a tool, the model reads **only** these (Module 3)',
        'All three only **read**. The one write is a person clicking **Post**',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — UX',
      subtitle: 'Switch to Cursor: demo/04_ux.md',
      icon: 'rocket',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Takeaway',
      icon: 'lightbulb',
      points: [
        'Plan the empty answer and the wrong answer, not just the happy path',
        'Write tool names and descriptions **for the model**',
        'A mock-up costs minutes: show it to someone who’ll use it before anything is built',
      ],
    },
  },

  // ---- Section 5: Features ----
  {
    type: 'title',
    content: {
      title: '5. Features',
      subtitle: 'One file each, with tests waiting to be written',
      icon: 'folder-tree',
    },
  },
  {
    type: 'code',
    content: {
      title: 'features/find-similar-tickets.md',
      code: `# Find similar tickets

**Who:** a support engineer with a new ticket.
**Why:** to see whether we've had this before, and the fix.

## Acceptance criteria
- Given #48655, when I search with its number, then CTS-1187
  is in the top five, and so are at least two of #48362,
  #48375, #48433 and #48470.
- Given #48405 (the licence dongle), when I search, then
  CTS-1193 is ranked above CTS-1164.

## Out of scope
## Depends on
## Open questions`,
      highlights: [
        'Real examples from the data',
        'Part two’s tools and the agent get files too',
      ],
    },
  },
  {
    type: 'comparison',
    content: {
      title: 'Acceptance criteria you can check',
      left: {
        label: 'Can’t be checked',
        items: [
          'The search should be accurate',
          'Results should be relevant',
          'It should handle errors well',
        ],
      },
      right: {
        label: 'Pass or fail',
        items: [
          '**Given** #48655, **when** I search, **then** CTS-1187 is in the top five',
          '**Given** “dark mode please”, **then** it says nothing similar was found',
          '**Given** empty text, **then** the tool says what was wrong',
        ],
      },
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Why one file per feature',
      icon: 'file',
      points: [
        'A coding agent works on **one** feature with its file and the brief, not the whole plan',
        'Small enough to build and check in **a day**',
        '**Depends on** gives the order; **Open questions** gives the owners',
        'In Module 12, each criterion becomes a **test**',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — Features',
      subtitle: 'Switch to Cursor: demo/05_features.md',
      icon: 'rocket',
    },
  },
  {
    type: 'code',
    content: {
      title: 'Thirteen features',
      code: `features/
  import-tickets.md          tool-search-tickets.md
  clean-tickets.md           tool-get-ticket.md
  ticket-cards.md            tool-list-problem-areas.md
  find-similar-tickets.md    triage-agent.md
  problem-areas.md           agent-drafts.md
  search-page.md
  not-the-same.md
  keep-it-current.md`,
      highlights: [
        'Eight for the software, five for part two',
        'From the worked example: `example/issue-finder/features/`',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Takeaway',
      icon: 'lightbulb',
      points: [
        'If nobody can say pass or fail without asking someone, it isn’t a criterion yet',
        'Use real examples from the data: they become the tests',
        'Ask what in the brief **no feature covers**',
      ],
    },
  },

  // ---- Section 6: Technology ----
  {
    type: 'title',
    content: {
      title: '6. Technology',
      subtitle: 'Decisions, options, reasons',
      icon: 'blocks',
    },
  },
  {
    type: 'code',
    content: {
      title: 'One decision',
      code: `## 4. Search

- Words, as now: already fails (see RESEARCH.md).
- OpenAI file search: hosted, $2.50 per 1,000 searches
  plus storage. It returns results, not the vectors.
- Our own embeddings: text-embedding-3-small of each
  ticket's card, kept in ChromaDB on the server's disk.

Chosen: our own embeddings in ChromaDB. Problem areas
group tickets by their vectors, which file search
doesn't give us.`,
      highlights: [
        'Options, a choice, and a **reason**',
        'In six months the reason is what matters: it says when to change the decision',
      ],
    },
  },
  {
    type: 'comparison',
    content: {
      title: 'Build or buy',
      left: {
        label: 'Buy: Zendesk Copilot',
        items: [
          'Similar tickets by meaning, **today**',
          '£2,400 a year for five agents',
          'Zendesk only: no Jira, no problem areas',
        ],
      },
      right: {
        label: 'Build',
        items: [
          'Joins Jira and Zendesk, all history',
          'Problem areas, our own tools and agent',
          'About **$3.50** a month of model calls, plus weeks of work',
        ],
      },
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — Technology',
      subtitle: 'Switch to Cursor: demo/06_technology.md',
      icon: 'rocket',
    },
  },
  {
    type: 'comparison',
    content: {
      title: 'Cheap to change, and not',
      left: {
        label: 'Cheap: decide quickly',
        items: [
          'The web framework and the page',
          'The agent’s model, the card model',
          'How often it checks for new tickets',
        ],
      },
      right: {
        label: 'Expensive: take your time',
        items: [
          'Where ticket text goes, under which agreement',
          'The embedding model: every vector and threshold changes',
          'Anything that **writes** to Zendesk',
        ],
      },
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Takeaway',
      icon: 'lightbulb',
      points: [
        'Prefer what the team already uses, and the simplest thing that meets the criteria',
        'Tell the agent to **ask** before choosing anything about your team, data or budget',
        'Worked example: measure Copilot on the golden set **before** building',
      ],
    },
  },

  // ---- Section 7: The plan ----
  {
    type: 'title',
    content: {
      title: '7. The plan',
      subtitle: 'Small steps, each with a check',
      icon: 'route',
    },
  },
  {
    type: 'code',
    content: {
      title: 'Step 1: end to end, thinly',
      code: `Features: a first cut of import-tickets, find-similar-tickets,
search-page and tool-search-tickets.

At the end: the exports are read; each ticket's raw text is
embedded; a bare page lists the five closest tickets; and an
MCP server with one tool is set up in Cursor.

Check: searching 48655 lists five tickets, none of them
#48655. In Cursor, "have we had contactless timeouts
before?" calls search_tickets. Write down where CTS-1187
comes: it may not be in the top five yet.`,
      highlights: [
        'Both parts, all the way through, **thinly**',
        'Step 2 is the golden set, so every later step has a number to beat',
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'AGENTS.md',
      code: `## Read first
- PLAN.md: work on one step at a time.
- features/: the files the step names. Their acceptance
  criteria are the definition of the step.
- TECH.md before choosing any library or service.

## Rules
- Nothing writes to Jira or Zendesk, except Post.
- Don't change an acceptance criterion to make it pass.

## Done means
1. The step's acceptance criteria pass, each with a test.
2. Earlier steps still pass; the golden-set score is no lower.
3. PLAN.md marks the step done, with the score.`,
      highlights: [
        'Cursor reads it in **every** chat',
        'Short: it points at the other files',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — The plan',
      subtitle: 'Switch to Cursor: demo/07_the_plan.md',
      icon: 'rocket',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Now build',
      icon: 'wrench',
      points: [
        'A **new chat** for each step: the files are the memory, not the conversation',
        '**Plan** mode: “Plan step 1 of PLAN.md”',
        'Read its plan, change it, then build',
        'Bring what you have to **Module 12**',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Takeaway',
      icon: 'lightbulb',
      points: [
        'Join everything up first, thinly; nothing waits until the end',
        'Every step says **how we’ll know** it’s done',
        'Module 12 makes those checks automatic',
      ],
    },
  },

  // ---- Wrap-up ----
  {
    type: 'title',
    content: {
      title: 'Wrap-up',
      subtitle: 'A folder of decisions',
      icon: 'check-circle',
    },
  },
  {
    type: 'code',
    content: {
      title: 'The folder',
      code: `issue-finder/
  REQUEST.md      what they asked for
  BRIEF.md        who it's for, what success looks like
  RESEARCH.md     what we have, what exists, what to buy
  UX.md           where, how, and the model as a user
  mockup.html     something to show people
  features/       one file each, with acceptance criteria
  TECH.md         decisions, options and reasons
  PLAN.md         small steps, each with a check
  AGENTS.md       for the agent that builds it`,
      highlights: [
        'Each file answers one question',
        'Each was drafted by an agent and **decided** by a person',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'What we learned',
      icon: 'check-circle',
      points: [
        'Decide what kind of thing it is, and whether to buy it, first',
        'Have the agent **interview** you; keep the facts yours',
        'Research with sources and dates; try what you have',
        'Plan the empty and wrong answers, and the model as a user',
        'Features with acceptance criteria you can check',
        'Decisions with reasons; a plan of small steps, each with a check',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Final exercise: further reading',
      subtitle: 'further-reading/README.md',
      icon: 'book-open',
    },
  },
];
