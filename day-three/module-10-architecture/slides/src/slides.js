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
      title: 'Module 10 — Three Kinds of Change',
      subtitle: 'How do you tell an AI agent what “done” means?',
      icon: 'git-branch',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Who decides when the code is right?',
      icon: 'zap',
      points: [
        'An agent spots two names in a payroll file: `A. Shah` and `a. shah`',
        'Should it tidy up the spelling or keep two separate pay records?',
        'The code tells you what happens today. Payroll decides what **must** happen',
        'Write down that decision so a **test** can catch a change',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Fenwick Provisions',
      icon: 'clipboard-list',
      description: `
        Ruth runs payroll at **Fenwick Provisions**, a wholesaler. Every Friday she double-clicks **Overtime**, an old Windows script written in **VBScript**. It reads **shifts.csv** and writes **overtime.csv**.

        The company also has a staff API. Ruth wants to pick a week on her PC and see exactly the same overtime figures.

        Same numbers. Three kinds of change.
      `,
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
      title: 'Set the context',
      icon: 'compass',
      points: [
        'One folder: **overtime.vbs** and the CSV. Leave the API out of this chat',
        'Choose a **Python** script, a **.NET** console app or a **TypeScript** program',
        'Name your choice in the prompt. “Modernise it” leaves that decision to the agent',
        'Done means the same shifts produce the same columns, rows and pay',
      ],
      credit:
        'If you pick .NET: 11.0.1 is the current release, 8 December 2026, and .NET 10 is the LTS to November 2028. Checked 12 December 2026. https://dotnet.microsoft.com/en-us/download/dotnet',
    },
  },
  {
    type: 'code',
    content: {
      title: 'Set the scope before writing code',
      code: `This folder is Overtime. Payroll double-clicks
overtime.vbs every Friday: shifts.csv in,
overtime.csv out. It is VBScript, run with cscript.

Read only this project.
The replacement is a Python script.
Keep the CSV formats and optional file paths.
Leave the rules alone, including the quirks.
Write nothing yet. Tell me what you plan to do.`,
      highlights: [
        'Change the Python sentence if you chose a different language',
        '**Write nothing yet** gives you a chance to catch a misunderstanding',
        'Check that the agent describes a replacement, not a redesign',
      ],
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Document the existing behaviour',
      icon: 'file-text',
      points: [
        'Ask the agent to read the script and write **BEHAVIOUR.md**',
        'For each rule, ask for the function that implements it and an example',
        'Check the other direction too. Did the agent miss a rule in the code?',
        'Agree which quirks to keep, then commit the document before the rewrite',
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
      title: 'Tests on the old script',
      icon: 'flask',
      points: [
        'Write tests from **BEHAVIOUR.md**. Run the old script with **cscript** on Windows',
        'If a test fails, compare the input, the test, the document and the actual output',
        'If you find a bug, decide with payroll whether to preserve it or fix it separately',
        'Commit the passing tests before replacing the script. Run them again on the replacement',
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
      title: 'What must stay the same?',
      icon: 'lightbulb',
      points: [
        'Start with the behaviour payroll relies on, including the quirks',
        'Use the old script to check your expectations before you replace it',
        'If the replacement fails a test, inspect the difference before changing either one',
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
      title: 'Plan mode',
      icon: 'map',
      points: [
        'Switch to **Plan**. Ask for a proposal before changing any application code',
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
      title: 'Ask for a plan you can review',
      code: `Add a way to get one week's overtime
from the staff API.

Plan only. Write PLAN.md in this folder.
Do not change the application code.

Look at GET /shifts and BEHAVIOUR.md.
Explain how the API will run the Overtime program
without copying the payroll rules.`,
      highlights: [
        'Leave the route open so you can discuss what the agent proposes',
        '**BEHAVIOUR.md** explains the calculation. It cannot perform it',
      ],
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
      title: 'What would you approve in PLAN.md?',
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
      title: 'Test the plan you approved',
      icon: 'flask',
      points: [
        'The route is new. **PLAN.md** defines what its responses should be',
        'For `2026-12-07`, compare the JSON with just the `07/12/2026` rows in **overtime.csv**',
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
        Imagine the agent writes a second **Calculate** function in the API. Both versions agree today. All the tests pass.

        Next year payroll adds a holiday to Overtime. Who remembers to change the API too?

        Read the **diff** against **PLAN.md**. Look for a call to Overtime, not another calculation.
      `,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'What does the new route promise?',
      icon: 'lightbulb',
      points: [
        'Agree how callers request a week and what they get back',
        'Check the responses with tests',
        'Check the implementation too. Does the API still use the Friday calculation?',
      ],
    },
  },

  // ---- 3. Desktop ----
  {
    type: 'title',
    content: {
      title: '3. A desktop app',
      subtitle: 'How can three agents build one window in parallel?',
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
    type: 'standard',
    content: {
      title: 'Turn Ruth’s request into a specification',
      icon: 'file-text',
      points: [
        'Start from the paragraph in **REQUEST.md**',
        'In Plan mode, draft **SPEC.md**: who uses the window and what they need to do',
        'Leave out login, a database and a second window. Ruth asked for none of them',
        'Before splitting the work, agree how the parts of the window will share data',
      ],
    },
  },
  {
    type: 'rules',
    content: {
      title: 'Design the window for parallel work',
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
      title: 'Create a Jira story for each feature',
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
      title: 'Build features in parallel',
      icon: 'git-branch',
      points: [
        'Build the shell with three empty controls. Merge it into **main** first',
        'Start one branch per story. Give each a **separate checkout**: its own folder of files',
        'Start a new chat in each folder. Give it one feature file and one control to edit',
        'Review each branch and merge it yourself. Then check the controls work together',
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
      title: 'Test each feature, then the whole app',
      icon: 'check-circle',
      points: [
        'Before merging each branch, test its **Done when** conditions',
        'After merging, open the window, pick **7 December 2026** and save the CSV',
        'Filter the Friday file to `week = 07/12/2026`. Does the saved CSV match those rows?',
        'Does the total on screen equal the sum of **pay** in those same rows?',
      ],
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
            'Split **SPEC.md** into feature files. Copy them into Jira',
            'Merge the shell, then start one chat per feature',
            'Test each control, then the whole window',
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
        'Ask what “done” means before the agent starts coding',
        'Review the rules yourself. Would the tests catch a change to Ruth’s pay figures?',
        'Follow one week from the Friday file through the API to the window',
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
