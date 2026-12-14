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
      title: 'Module 11 — Working with Claude Code',
      subtitle: 'How do I get Claude to do the right thing?',
      icon: 'target',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'What have you brought?',
      icon: 'users',
      points: [
        'Pick **one** thing you’d like to fix. Who would notice the difference?',
        'Use code you’re allowed to share with Claude. Leave out secrets and customer data',
        'Start on a clean branch or a spare copy. Check `git status`',
        'No project? Join me on **Warm Wake** from Module 7',
      ],
    },
  },

  // 1. Get Claude to ask the questions.
  {
    type: 'description',
    content: {
      title: 'Would you give Claude this job?',
      icon: 'question',
      description: `“The heating comes on too early. Change the limit from 90 minutes to 30.”

What could Claude get **exactly right** about that request and still get **wrong** for the customer?`,
    },
  },
  {
    type: 'code',
    content: {
      title: 'Demo — Interview me',
      code: `Customers in small flats say the heating comes on too early.
Ask me one question at a time. Wait for my answer.
Find out what should change and what must stay the same.
Don't suggest a fix yet.`,
      highlights: [
        'In the project folder, start `claude`. Use **Shift+Tab** to select **Plan** mode',
        'Switch to the terminal: `demo/01_warm_wake.md`, part 1',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Your turn — Get interviewed',
      icon: 'rocket',
      description: `Start Claude Code in **Plan mode**. Describe the problem in one sentence.

“Interview me, one question at a time. Ask for a real example, who it affects and what we must preserve. Play it back to me before you propose anything.”

**Bring back** one question that changed your mind.`,
    },
  },
  {
    type: 'comparison',
    content: {
      title: 'Check-in — Who loses out?',
      left: {
        label: 'Flat 3B',
        items: [
          'Warm by **07:00**',
          'Needs 24 minutes. Start at **06:36**',
          'A 30-minute limit still allows it to start too early',
        ],
      },
      right: {
        label: '14 Mill Lane',
        items: [
          'Scheduled for **06:30**',
          'Already at the 90-minute limit. Keep **05:00**',
          'A 30-minute limit takes away an hour of heating',
        ],
      },
    },
  },

  // 2. Find the relevant code.
  {
    type: 'comparison',
    content: {
      title: 'What does Claude need to know?',
      left: {
        label: 'You know',
        items: [
          'What the customer actually reported',
          'Which result you trust',
          'Why the limit exists',
        ],
      },
      right: {
        label: 'Claude can look up',
        items: [
          'Where the input comes from',
          'Which functions decide the result',
          'What the tests already cover',
        ],
      },
    },
  },
  {
    type: 'code',
    content: {
      title: 'Demo — Follow one input',
      code: `Start with @homes/flat-3b.json.
Trace the heat-ups through to the time printed on screen.
Show me the functions in order, with file and line references.
Which of those functions do our tests call directly?`,
      highlights: [
        'Type `@` to point Claude at a file. Stay in **Plan mode**',
        'Open one of the references together. Does it say what Claude says it says?',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Your turn — Trace one example',
      icon: 'rocket',
      description: `Give Claude a starting point: a file, a test, a screen or an error message.

“Follow this example from input to result. Show me where the important decisions happen. Cite the code and flag anything you had to guess. Don’t edit anything.”

**Bring back** one reference you checked yourself.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Check-in — Where did you look?',
      icon: 'users',
      points: [
        'What did Claude find that you didn’t know about?',
        'Did it follow the path your example actually takes?',
        'Warm Wake’s tests supply a heating rate. Who **calculates** it?',
        'If Claude picked the wrong path, what clue would put it back on track?',
      ],
    },
  },

  // 3. Separate a plausible explanation from evidence.
  {
    type: 'description',
    content: {
      title: 'Why exactly 90 minutes?',
      icon: 'search',
      description: `Perhaps the **limit** is wrong.

Perhaps the time we calculate **before** applying the limit is much too large.

What could we measure to tell the difference?`,
    },
  },
  {
    type: 'code',
    content: {
      title: 'Demo — Test an explanation',
      code: `python -m unittest
python -m dormouse homes/flat-3b.json
python -m dormouse homes/house-14.json`,
      highlights: [
        'Run these in a second terminal. Predict both start times first',
        'Ask Claude: “What units does each function expect? Show me the arithmetic for Flat 3B.”',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Your turn — Can you prove it?',
      icon: 'rocket',
      description: `“Give me two possible causes. What would I see if each were true? Suggest the smallest local check that would tell them apart. Wait for me to run it.”

Run a check you understand. **Bring back** the result, even if neither explanation fits.

Can’t reproduce it? What’s missing from your example?`,
    },
  },
  {
    type: 'code',
    content: {
      title: 'Check-in — Which guess survived?',
      code: `Flat 3B gained 7.5 degrees in 90 minutes.

learned_rate       7.5 / 90 = 0.0833... degrees per minute
minutes_to_heat    expects 5 degrees per hour

Time for 2 degrees at 5 degrees per hour: 24 minutes`,
      highlights: [
        'The **90-minute limit** hid a mismatch in units',
        'What did your check rule out? What’s still a guess?',
      ],
    },
  },

  // 4. Challenge the proposed change.
  {
    type: 'standard',
    content: {
      title: 'Would you approve the plan?',
      icon: 'clipboard-list',
      points: [
        'Which behaviour should change? Which should stay the same?',
        'What’s the smallest change you could review on its own?',
        'Which files would surprise you in the diff?',
        'What would make you reject the fix even if the example works?',
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'Demo — Challenge the plan',
      code: `We could change the function that produces the rate,
or the one that uses it. Compare the two.

Check all callers and the path for a home with no history.
Which change would you choose, and why?
Give me a plan. Wait for approval.`,
      highlights: [
        'Find a case the first suggestion might break',
        'Ask for a smaller plan if you can’t check each step',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Your turn — Cut the scope',
      icon: 'rocket',
      description: `“Plan the smallest change that meets my goal. Name the files, the first test and the check after each step. What could break elsewhere? What can we leave for another day?”

Cross out anything you don’t need. **Bring back** one decision you made yourself.`,
    },
  },
  {
    type: 'comparison',
    content: {
      title: 'Check-in — What did you leave out?',
      left: {
        label: 'In our fix',
        items: [
          'Test a known heat-up rate',
          'Return the units the caller expects',
          'Check both homes and the no-history case',
        ],
      },
      right: {
        label: 'Out of scope',
        items: [
          'Change the 90-minute limit',
          'Add a setting for customers',
          'Rewrite the heating schedule',
        ],
      },
    },
  },

  // 5. Hand the work to another session.
  {
    type: 'comparison',
    content: {
      title: 'What should Claude remember?',
      left: {
        label: 'Every task: CLAUDE.md',
        items: [
          'How to run the project and tests',
          'Team conventions Claude can’t infer',
          'Dormouse imports its shared rules with `@AGENTS.md`',
        ],
      },
      right: {
        label: 'This task: a handover',
        items: [
          'A failing example and a working one',
          'What we’ve ruled out',
          'The next step and where to stop',
        ],
      },
    },
  },
  {
    type: 'code',
    content: {
      title: 'Demo — Start a fresh session',
      code: `Summarise this job for a colleague in five lines.
Include the two homes, the evidence, the agreed scope
and the first test. Flag anything we haven't checked.`,
      highlights: [
        'Keep a copy. Open a second `claude` session in the same folder',
        'Paste the handover. Ask “What would you do first?” before allowing edits',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Your turn — Hand it over',
      icon: 'rocket',
      description: `“Write a handover for a fresh session. Separate what we observed from what we suspect. Include the command to reproduce it, the expected result and the first check.”

Read it. Correct it. Try it in a fresh **Plan mode** session.

**Bring back** one thing the new session needed to know.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Check-in — Ready to change code?',
      icon: 'users',
      points: [
        'What would the new session do first? Is that what you intended?',
        'What have you explained twice that belongs in `CLAUDE.md`?',
        'What are you still unsure about? Ask the room',
        'Keep your example, your plan and your first check for **Module 12**',
      ],
    },
  },
];
