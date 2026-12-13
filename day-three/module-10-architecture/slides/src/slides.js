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
      title: 'Module 10 — Three Kinds of Change',
      subtitle: 'Upgrade, extend, or start. The tests say when it is done.',
      icon: 'git-branch',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'It will write the code',
      icon: 'zap',
      points: [
        'An agent can port a project, add a route, or open a new window',
        'It cannot tell a **requirement** from an accident in the old code',
        'Your job is to write down what must stay true, where a **test** can reach it',
        'Three jobs today. The notes you write first are different each time',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Fenwick Provisions',
      icon: 'clipboard-list',
      description: `
        **Fenwick Provisions** is a wholesaler. Every Friday, payroll runs **Overtime** by double-clicking a **VBScript**: a CSV of shifts in, a CSV of overtime out. Windows Script Host has run that language since the late 1990s.

        Beside it sits a small **ASP.NET Core** staff API. Ruth, who runs payroll, also wants those numbers in a window on her PC.

        Same numbers. Three kinds of change.
      `,
    },
  },

  // ---- 1. Upgrade ----
  {
    type: 'title',
    content: {
      title: '1. Upgrade the tool',
      subtitle: 'A VBScript. You name what replaces it',
      icon: 'refresh-cw',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Set the context',
      icon: 'compass',
      points: [
        'One folder: **overtime.vbs** and the CSV. Leave the API out of this chat',
        'Pick the replacement out loud, before the chat, and name that one in the prompt',
        'A **Python** script, a **.NET** console, or a **TypeScript** program',
        'Done means the same two files and the same numbers. "Modern" is not a target',
      ],
      credit:
        'If you pick .NET: 11.0.1 is the current release, 8 December 2026, and .NET 10 is the LTS to November 2028. Checked 12 December 2026. https://dotnet.microsoft.com/en-us/download/dotnet',
    },
  },
  {
    type: 'code',
    content: {
      title: 'The prompt that sets it',
      code: `This folder is Overtime. Payroll double-clicks
overtime.vbs every Friday: shifts.csv in,
overtime.csv out. It is VBScript, run with cscript.

Read only this project.
The replacement is a Python script.
Same columns, same numbers.
Leave the rules alone, including the quirks.
Write nothing yet.`,
      highlights: [
        '**Write nothing yet.** Otherwise it rewrites whichever file is open',
        'That one sentence is the choice. Python, a .NET console, or TypeScript',
        'One project. If it can see the API, it will join the two',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'A document of what it does',
      icon: 'file-text',
      points: [
        'Ask it to read the code and write **BEHAVIOUR.md**',
        'Every rule names the place in the code it came from',
        'A rule with no place is a guess. Send that rule back',
        'You edit the document, then commit it. That is the spec of today',
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'BEHAVIOUR.md',
      code: `# What Overtime does

## Files
shifts.csv in. overtime.csv out. The columns.

## Rules
- The rule, in one sentence.
- Where: overtime.vbs, the function.
- An example, with numbers.

## Quirks we are keeping
## Out of scope`,
      highlights: [
        'Quirks stay. The rounding, and the case-sensitive names, are behaviour',
        '**Out of scope** is where a nicer file format goes',
        'You should be able to tick every rule against the code',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Tests on the old script',
      icon: 'flask',
      points: [
        'The tests are written from **BEHAVIOUR.md**',
        'They run **cscript** on the VBScript, and they go green before any new program exists',
        'A test that fails on the old tool is a wrong test. Fix the test',
        'Commit the green run. It is the last known payroll',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — Upgrade the tool',
      subtitle: 'Switch to Cursor: demo/01_upgrade.md',
      icon: 'rocket',
    },
  },
  {
    type: 'description',
    content: {
      title: 'Why this breaks',
      icon: 'warning',
      description: `
        The new program runs, the new tests pass, and Friday's file is wrong.

        The behaviour doc never mentioned the bank holidays, so no test asked. Or the agent tidied the rounding while it moved the code, and the tests were written from the tidied version.

        The tests protect the rules that were written down **first**.
      `,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Takeaway',
      icon: 'lightbulb',
      points: [
        'Context, then a behaviour doc you have read, then tests on the old script, then the move',
        'The tests are a photograph of today, quirks included',
        'A red test after the move is a change in behaviour. That is what they are for',
      ],
    },
  },

  // ---- 2. Endpoint ----
  {
    type: 'title',
    content: {
      title: '2. Add an endpoint',
      subtitle: 'Plan mode, then the route',
      icon: 'plug',
    },
  },
  {
    type: 'description',
    content: {
      title: 'Say it loosely',
      icon: 'message-square',
      description: `
        The staff API is already on .NET 11. It has **GET /shifts**.

        The business says: *"Add a way to get a week's overtime."*

        No route, no date format, no word about whose rules. That gap is the point of the plan.
      `,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Plan mode',
      icon: 'map',
      points: [
        'Switch to **Plan**. It may write a plan. It may not edit the project',
        'Have it put the plan in **PLAN.md**, so you can mark it up',
        'The plan names the files, the route, the status codes, and what it will leave alone',
        'A wrong plan is a sentence to correct. A wrong implementation is a diff',
      ],
      credit:
        'Plan mode writes the plan for approval before it edits the project. Checked 12 December 2026. https://docs.grok.com/build/agents-window/agent/plan-mode',
    },
  },
  {
    type: 'code',
    content: {
      title: 'The prompt',
      code: `Add a way to get one week's overtime
from the staff API.

Plan only. Write PLAN.md in this folder.
Do not change the project.

Look at GET /shifts, and at Overtime's
BEHAVIOUR.md. Use those rules.
Do not write a second copy of them.`,
      highlights: [
        'Loose on purpose. The plan is where the gaps have to show up',
        'Say **plan only** in the prompt, as well as switching the mode',
        'Point at the behaviour doc, or it invents a second set of rules',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'What you check',
      icon: 'search',
      points: [
        'The route, and the week: a **Monday**, written down',
        'The date. The tool says `07/12/2026`. The API says `2026-12-07`. The plan picks one',
        'It calls the overtime rules. It does not paste them into the endpoint',
        '400 when the date is not a Monday. 200 and an empty list when nobody worked',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — Add an endpoint',
      subtitle: 'Switch to Cursor: demo/02_endpoint.md',
      icon: 'rocket',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Tests after the code',
      icon: 'flask',
      points: [
        'The behaviour is new, so there is no old run to photograph',
        'Tests come from the plan you accepted: a known week, an empty week, a bad date',
        'The known week must match **overtime.csv** for the same shifts',
        'Two different answers means the endpoint has its own rules',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Why this breaks',
      icon: 'warning',
      description: `
        The plan said it would share the rules. The diff copies them into the endpoint and adjusts Sunday. The tests were written against the copy, so they pass.

        Read the diff against **PLAN.md**. The agent's summary of what it did is not the check.
      `,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Takeaway',
      icon: 'lightbulb',
      points: [
        'A loose request is a fine way to start. An unread plan is the expensive part',
        'Accept the plan, then let it build **that** plan',
        'The tests check the plan you accepted',
      ],
    },
  },

  // ---- 3. Desktop ----
  {
    type: 'title',
    content: {
      title: '3. A desktop app',
      subtitle: 'Spec, tickets, then side by side',
      icon: 'box',
    },
  },
  {
    type: 'description',
    content: {
      title: 'Week board',
      icon: 'calendar',
      description: `
        One window for Ruth. She picks a week, reads the rows, reads the total, and saves the CSV the Friday job already writes.

        **WPF**, on .NET 11. It runs on Windows. One window is the whole app. The numbers come from the endpoint you just added.
      `,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Spec it in Plan mode',
      icon: 'file-text',
      points: [
        'Start from the paragraph in **REQUEST.md**',
        'Plan mode writes **SPEC.md**: who it is for, what the window shows, what it refuses',
        'Take out login, a database, or a second window',
        'The spec names the seam: a **shell**, and three controls, so the features can be built apart',
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'features/show-the-rows.md',
      code: `# Show the rows

Why: Ruth checks a name before she sends the file.

Done when:
- Given a Monday, the grid shows name, date,
  hours, rate and pay.
- Given a week with no shifts, the grid is empty
  and says so.
- The grid does not edit the numbers.

Not this feature:
the week picker, the total, the CSV.`,
      highlights: [
        'One file, one feature, and a line that sends the rest elsewhere',
        '**Done when** is something a test can fail',
        'The shell is in the spec. It is built first, and merged, before these three start',
      ],
    },
  },
  {
    type: 'rules',
    content: {
      title: 'Then make a Jira for each file',
      rules: [
        {
          icon: 'folder-plus',
          rule: 'One epic',
          example: 'Week board. The three stories hang off it.',
        },
        {
          icon: 'file-text',
          rule: 'One story per feature file',
          example: 'The summary is the heading, copied.',
        },
        {
          icon: 'clipboard-list',
          rule: 'Paste the file',
          example: 'The description is the feature file. The same words.',
        },
        {
          icon: 'git-branch',
          rule: 'Write the key back',
          example: 'Into the feature file. The branch takes the key.',
        },
      ],
    },
  },
  {
    type: 'comparison',
    content: {
      title: 'The ticket is a copy',
      left: {
        label: 'features/show-the-rows.md',
        code: `# Show the rows

Done when:
- Given a Monday, the grid shows
  name, date, hours, rate and pay.
- An empty week says so.
- The grid does not edit numbers.

Not this feature:
the week picker, the total, the CSV.`,
      },
      right: {
        label: 'WB-14  ·  Show the rows',
        code: `Epic: Week board

Description:
(the feature file, pasted)

Branch:
WB-14-show-the-rows`,
      },
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Build them side by side',
      icon: 'git-branch',
      points: [
        'Merge the **shell** on its own first. The controls need a window that is already in main',
        'One new chat per story. Each chat gets that feature file, and leaves the other controls alone',
        'Separate checkouts. Two chats in one working tree overwrite each other',
        'You integrate. A chat does not pull the other branches',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — Week board',
      subtitle: 'Switch to Cursor: demo/03_desktop.md',
      icon: 'rocket',
    },
  },
  {
    type: 'description',
    content: {
      title: 'Why this breaks',
      icon: 'warning',
      description: `
        Both chats edit **MainWindow.xaml**. Each branch's tests pass. Together, the window does not compile.

        Side by side needs the seam from the spec: three controls, and a shell that is already in main.
      `,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Then test',
      icon: 'check-circle',
      points: [
        "On each branch, tests for that file's **Done when**, green before you merge it",
        'With all three in main, one test through the window: a known Monday, the total, a saved CSV',
        'Diff that CSV against the Friday file. The same shifts, the same numbers',
        'That test is the product. The feature tests never see the whole window',
      ],
    },
  },

  // ---- Wrap-up ----
  {
    type: 'title',
    content: {
      title: 'Wrap-up',
      subtitle: 'Same numbers, three kinds of notes',
      icon: 'check-circle',
    },
  },
  {
    type: 'three-way',
    content: {
      title: 'What you write first',
      columns: [
        {
          label: 'Upgrade',
          items: [
            'The code is the spec, until **BEHAVIOUR.md** says it',
            'Tests on the **old** script, then the move',
            'One chat, after the doc is committed',
          ],
        },
        {
          label: 'Endpoint',
          items: [
            'The **plan** is the spec',
            'Tests after, from the plan you accepted',
            'One chat, and only once you have accepted it',
          ],
        },
        {
          label: 'Desktop app',
          items: [
            'The **feature files** are the spec, and the tickets are copies',
            'Tests on each branch, then one through the window',
            'One chat per ticket, after the shell is merged',
          ],
        },
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'What we learned',
      icon: 'lightbulb',
      points: [
        'Write the behaviour in the form the next step can check',
        'Read it yourself. The agent drafts quickly, and it is a poor judge of done',
        'Tests protect what was written down',
        'Module 11 plans a whole project this way, before the building starts',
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
