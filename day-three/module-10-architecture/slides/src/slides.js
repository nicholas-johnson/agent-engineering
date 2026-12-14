const rowsFeature = `# Show the rows

Why: Ruth checks each person's pay.

Done when:
- The grid shows name, week, hours,
  rate and pay for each row.
- An empty list shows "No overtime".
- Ruth cannot edit the figures.

Not this feature:
Week picker, total or CSV export.`;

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
      title: 'Module 10 - Coding and Architecting for AI',
      icon: 'git-branch',
    },
  },

  {
    type: 'code',
    content: {
      title: 'Give Claude Code the project',
      code: `# In a working copy of the starter project
claude

# First message to Claude
Read this project. What does it do today?
Show me where you found that in the files.
What do you need to know before we change it?
Don't edit anything yet.`,
      highlights: [
        'Give Claude the context the files cannot supply: who needs the change and why',
        'Review the first attempt together. Run it, show Claude any mismatch and try again',
      ],
    },
  },

  // ---- 1. Upgrade ----
  {
    type: 'title',
    content: {
      title: '1. Upgrade the tool',
      subtitle: 'Change the language. Keep the payroll figures.',
      icon: 'refresh-cw',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'The starting project: Overtime',
      icon: 'compass',
      points: [
        'The script is too old to run. We need to replace it.',
        'Choose the replacement: **Python**, a **.NET** console app or **TypeScript**',
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'Give Claude the payroll context',
      code: `This folder is Overtime. Payroll double-clicks
overtime.vbs every Friday: shifts.csv in,
overtime.csv out. It is VBScript, run with cscript.

Read only this project.
The replacement is a Python script.
Keep the CSV formats and optional file paths.
Leave the rules alone, including the quirks.
Read the script and the shifts. What must stay
the same? Show me the evidence. No edits yet.`,
      highlights: [
        'Change the Python sentence if you chose a different language',
        '**No edits yet** gives you a chance to catch a misunderstanding',
        'We’ll finish by running both programs on the same shifts and comparing their files',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — Replace the script and compare the files',
      subtitle: 'Switch to Claude Code: demo/01_upgrade.md',
      icon: 'rocket',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'What did Claude need to know?',
      icon: 'file-text',
      points: [
        'Which rules could Claude find in the script? Which decisions needed Ruth?',
        'Pick one rule in **BEHAVIOUR.md**. Find its function and its test',
        'Check the other direction too. Did Claude miss a rule in the code?',
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'BEHAVIOUR.md: are these the same person?',
      code: `# What Overtime does

## Files
shifts.csv: name,date,hours
overtime.csv: name,week,hours,rate,pay

## Quirks we are keeping
Names are case-sensitive.
Where: overtime.vbs, Calculate uses the name
as the dictionary key without changing its case.
Example: a. shah's 8 hours stay separate from A. Shah's.

## Out of scope
Merging records with similar names.`,
      highlights: [
        'The script treats these as two records. Only payroll can say whether that is right',
        'If payroll wants a change, give it a separate test and a separate change to review',
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'From a payroll rule to a test',
      code: `# overtime.vbs, in IsDoubleTime
If Weekday(dt) = vbSunday Then
    IsDoubleTime = True

# BEHAVIOUR.md
Sunday hours are paid at double time, even if
the employee has not worked 37.5 hours that week.

# Test case: one shift from shifts.csv
Given A. Shah works only 4 hours on Sunday 13/12/2026
When I run Overtime
Then I expect 4 hours at rate 2 for the week of 07/12/2026`,
      highlights: [
        '**IsDoubleTime** identifies Sundays. **Calculate** keeps those hours outside the 37.5',
        'Why just one shift? A test that requires a full working week could miss this rule',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Why run the tests twice?',
      icon: 'flask',
      points: [
        'On the **old script**, a failure asks whether we understood the behaviour',
        'On the **replacement**, the same test can catch a change to that behaviour',
        'If a figure differs, give Claude the input and both rows. Ask it to trace the difference',
        'If the old script has a bug, agree a separate fix with payroll',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Missing requirements',
      icon: 'warning',
      description: `
        Suppose the tests cover Sundays but miss the special dates in **IsDoubleTime**.

        The replacement passes every test. But what happens to B. Okonkwo’s six hours on **Friday 25 December**?

        Check the holiday rule against the old script. Add a test that would catch the missing double pay.
      `,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'What can we use in the next project?',
      icon: 'lightbulb',
      points: [
        'The replacement command takes two paths: a shifts file in and an overtime file out',
        '**BEHAVIOUR.md** explains the rules to the next Claude Code session',
        'The original Friday file gives us something independent to check the API against',
      ],
    },
  },

  // ---- 2. Endpoint ----
  {
    type: 'title',
    content: {
      title: '2. Add an endpoint',
      subtitle: 'A new way to ask for the same figures',
      icon: 'plug',
    },
  },
  {
    type: 'description',
    content: {
      title: 'Start with the business request',
      icon: 'message-square',
      description: `
        The staff API is already on .NET 11. It has **GET /shifts**.

        The business says: *"Add a way to get a week's overtime."*

        How do we specify a week? What if nobody worked? Where will the figures come from?
      `,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Give Claude the existing API',
      icon: 'map',
      points: [
        'Start in a copy of **data/staff-api**. Run `GET /shifts` and look at one date',
        'Start Claude Code in **Plan mode** with `claude --permission-mode plan`',
        'Give Claude the Overtime command we just ran and the behaviour document',
        'Ask for a proposal. What needs a decision before Claude can build the route?',
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'Start with Ruth’s request',
      code: `Read Program.cs, shifts.csv and BEHAVIOUR.md.
Ruth wants one week's overtime from the staff API.
The Friday program already calculates pay.

How would you add that without changing GET /shifts?
Tell me what you need me to decide.
Propose a plan before writing any code.`,
      highlights: [
        'Discuss the proposal with Claude. Then approve the plan and ask it to build the route',
        'We’ll finish by calling the running API and checking the response against Friday’s file',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — Build and call the endpoint',
      subtitle: 'Switch to Claude Code: demo/02_endpoint.md',
      icon: 'rocket',
    },
  },
  {
    type: 'comparison',
    content: {
      title: 'One calculation, two ways to run it',
      left: {
        label: 'Ruth’s Friday job',
        items: [
          'Ruth runs the replacement **Overtime** program',
          'It reads `shifts.csv` and applies the payroll rules',
          'Ruth gets `overtime.csv` for all the weeks in the file',
        ],
      },
      right: {
        label: 'The staff API',
        items: [
          'The API runs the **same program** with two file paths',
          'It passes its shifts file and a temporary output file unique to this request',
          'It reads the result and returns just the requested week as JSON',
        ],
      },
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Which decisions went into PLAN.md?',
      icon: 'search',
      points: [
        'Example: `GET /overtime?week=2026-12-07`. The week starts on **Monday**',
        'Keep the API’s date format. Convert `07/12/2026` from the CSV to `2026-12-07`',
        'Return **400** for an invalid date or a non-Monday. No shifts? Return **200** and `[]`',
        'Name the command that runs Overtime. Leave `GET /shifts` unchanged',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Test the plan you approved',
      icon: 'flask',
      points: [
        'The route is new. **PLAN.md** defines what its responses should be',
        'For `2026-12-07`, compare the JSON with just the `07/12/2026` rows in **friday.csv**',
        'Try an empty week and a Tuesday. Do you get the agreed status codes and responses?',
        'Write the tests before or after the code. Take the expected answers from the plan',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Duplicated business rules',
      icon: 'warning',
      description: `
        Imagine Claude writes a second **Calculate** function in the API. Both versions agree today. All the tests pass.

        Next year payroll adds a holiday to Overtime. Who remembers to change the API too?

        Read the **diff** against **PLAN.md**. Look for a call to Overtime, not another calculation.
      `,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'What does the window need to know?',
      icon: 'lightbulb',
      points: [
        'Keep the API running. Give the next Claude Code session the URL we just called',
        'Show it a real response, including how the API writes dates and pay',
        'Tell it what an empty week looks like. The window will need to explain that to Ruth',
      ],
    },
  },

  // ---- 3. Desktop ----
  {
    type: 'title',
    content: {
      title: '3. A desktop app',
      subtitle: 'Can we get from a paragraph to a working window?',
      icon: 'box',
    },
  },
  {
    type: 'description',
    content: {
      title: 'Week board',
      icon: 'calendar',
      description: `
        Ruth picks a week, checks each person’s overtime and reads the total pay. She saves that week’s rows in the Friday CSV format.

        We’ll use **WPF**, a .NET toolkit for building Windows apps. The window gets its figures from the endpoint you just added.
      `,
    },
  },
  {
    type: 'code',
    content: {
      title: 'Give Claude the brief and the live API',
      code: `Read REQUEST.md. That's the whole project so far.
Ruth needs one WPF window on Windows, using .NET 11.
The staff API is running. It owns the pay figures.

What would you build first so Ruth can try it?
What do you need to know about the API and the CSV?
Let's agree the first step before you edit anything.`,
      highlights: [
        'Start Claude Code in a copy of **data/week-board**. Supply the URL and a real response',
        'We’ll finish by picking a week, checking the total and opening the CSV Ruth saves',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — Build and use Week board',
      subtitle: 'Switch to Claude Code: demo/03_desktop.md',
      icon: 'rocket',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Did we build what Ruth asked for?',
      icon: 'check-circle',
      points: [
        'Select **7 December 2026**. Compare the grid with that week in the Friday file',
        'Check the displayed total against the sum of **pay** in those rows',
        'Open the saved CSV. Are the dates, columns and amounts in the Friday format?',
        'Switch to an empty week. Did the previous rows and total disappear?',
      ],
    },
  },
  {
    type: 'rules',
    content: {
      title: 'Where did we split the work?',
      rules: [
        {
          icon: 'template',
          rule: 'Shell: the window',
          example:
            'Hosts three controls. It takes the selected Monday, calls the API and passes the same rows to both displays.',
        },
        {
          icon: 'calendar',
          rule: 'Control 1: pick a week',
          example: 'Let Ruth choose a week. Tell the shell which Monday she picked.',
        },
        {
          icon: 'list',
          rule: 'Control 2: show the rows',
          example:
            'Display the rows the shell supplies. Show a message if the list is empty.',
        },
        {
          icon: 'calculator',
          rule: 'Control 3: total and export',
          example:
            'Add up the pay column and save the same rows as a CSV. Never recalculate overtime.',
        },
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'features/show-the-rows.md',
      code: rowsFeature,
      highlights: [
        'Write one **feature file** per control. Each describes one job',
        '**Done when** gives you a test. **Not this feature** tells the agent where to stop',
        'The grid takes rows as input. That boundary, or **seam**, lets you test it on its own',
      ],
    },
  },
  {
    type: 'rules',
    content: {
      title: 'If your team uses Jira',
      rules: [
        {
          icon: 'folder-plus',
          rule: 'One epic',
          example: 'Group the three stories under one epic called Week board.',
        },
        {
          icon: 'file-text',
          rule: 'One story per feature file',
          example: 'Use the file’s heading as the story summary.',
        },
        {
          icon: 'clipboard-list',
          rule: 'Paste the file',
          example: 'Copy the file into the description. If they disagree, the file wins.',
        },
        {
          icon: 'git-branch',
          rule: 'Write the key back',
          example:
            'Record the issue key in the file and use it in the branch name: WB-14-show-the-rows.',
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
        code: rowsFeature,
      },
      right: {
        label: 'WB-14  ·  Show the rows',
        code: rowsFeature,
      },
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Could we build the controls in parallel?',
      icon: 'git-branch',
      points: [
        'Build the shell with three empty controls. Merge it into **main** first',
        'Start one branch per story. Give each a **separate checkout**: its own folder of files',
        'Run `claude` in each folder. Give each session one feature file and one control to edit',
        'Review each branch and merge it yourself. Then check the controls work together',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Conflicting changes',
      icon: 'warning',
      description: `
        Two agents each add their control to **MainWindow.xaml**, the file that lays out the window. Both branches pass their tests. When you merge, the layouts conflict.

        Separate folders keep the agents from overwriting each other’s work. **Separate responsibilities** keep them from redesigning the same window.
      `,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'When the first attempt is wrong',
      icon: 'message-square',
      points: [
        'Tell Claude the exact steps you took, what you expected and what you saw',
        'Ask it to reproduce the problem and find the first point where the figures differ',
        'Review the change. Repeat the same steps yourself, then run the other tests',
      ],
    },
  },

  // ---- 4. CLI, MCP, UI ----
  {
    type: 'title',
    content: {
      title: '4. A tool, not another app',
      subtitle: 'One program. A command line, a window, and a tool for the agent.',
      icon: 'terminal',
    },
  },
  {
    type: 'three-way',
    content: {
      title: 'Separate the CLI, the MCP server and the UI',
      columns: [
        {
          label: 'CLI',
          items: [
            '**overtime.py** owns the pay rules',
            'Ruth’s Friday job runs it',
            'The tests run it too',
          ],
        },
        {
          label: 'MCP',
          items: [
            'A thin server the **agent** can call',
            'The tool runs the CLI and returns the rows',
            'Its description says when to call it, not how pay is calculated',
          ],
        },
        {
          label: 'UI',
          items: [
            '**Week board** is for Ruth',
            'It shows a week and saves the CSV',
            'It never contains the payroll rules',
          ],
        },
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'The tool calls the program',
      code: `@server.tool()
def overtime_for_week(week: str) -> str:
    """Overtime rows for one Monday.

    week is yyyy-mm-dd, such as 2026-12-07.
    Returns the Friday program's CSV rows.
    """
    run overtime.py with the shifts file
    and a temporary output file
    return the rows for that Monday`,
      highlights: [
        'The description tells Claude **when** to call the tool and how to write the date',
        'The body runs **overtime.py**. It does not contain 37.5, the rates or the holidays',
        'A holiday change belongs in the CLI. The window and the tool pick it up on the next call',
      ],
    },
  },
  {
    type: 'title',
    content: {
      title: 'Demo — Give Claude the overtime tool',
      subtitle: 'Switch to Claude Code: demo/04_tool.md',
      icon: 'rocket',
    },
  },
  {
    type: 'description',
    content: {
      title: 'The rules leaked into the tool',
      icon: 'warning',
      description: `
        The tool answers today’s question. Then you open **server.py** and find 37.5, the rates and the holidays copied into the function.

        Claude did not need to run Friday’s program. Next year’s holiday will be wrong, and the tests of the tool will still pass.

        The check is the same as the API’s: the diff should show a call to **overtime.py**.
      `,
    },
  },

  // ---- Wrap-up ----
  {
    type: 'title',
    content: {
      title: 'Wrap-up',
      subtitle: 'Where did the expected behaviour come from?',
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
            'Record existing rules in **BEHAVIOUR.md**',
            'Check them against the old script before replacing it',
            'Run the same tests on the replacement',
          ],
        },
        {
          label: 'Endpoint',
          items: [
            'Agree the new route in **PLAN.md**',
            'Test the responses you approved',
            'Read the diff to check the calculation is shared',
          ],
        },
        {
          label: 'Desktop app',
          items: [
            'Turn Ruth’s brief into **SPEC.md** and one file per feature',
            'Get a week on screen, then add the total and export',
            'Use the window and check the saved file',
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
        'Give Claude Code the project. Supply the business context the files cannot give it',
        'Run each change yourself. Use what you see to decide what to ask Claude next',
        'Keep the rules in the CLI. Let the UI and the MCP tool call it',
      ],
    },
  },
];
