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
        'No project? Try **Warm Wake** from Module 7 or pair up',
        'At each check-in, bring a question. You don’t need a finished fix',
      ],
    },
  },

  // 1. Get Claude to ask the questions.
  {
    type: 'comparison',
    content: {
      title: '1. Let Claude interview you',
      left: {
        label: 'Start with a solution',
        items: [
          '“Cache the search results.”',
          'Claude can do that without ever asking why',
          'What if the slow bit happens before the search?',
        ],
      },
      right: {
        label: 'Start with the problem',
        items: [
          '“Customers wait too long for the first result.”',
          'How long is too long? For which searches?',
          'How fresh do the results need to be?',
        ],
      },
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it — Get interviewed',
      icon: 'rocket',
      description: `Run \`claude\` in your project. Use **Shift+Tab** to select **Plan mode**. Describe the symptom in one sentence.

“Ask me one question at a time. Wait for each answer. Find out who’s affected, what success looks like and what must stay the same. Sum it up before suggesting a fix.”

**Bring back** a question you hadn’t thought to ask.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Q&A — Did the job change?',
      icon: 'users',
      points: [
        'What did you ask for at first? What would you ask for now?',
        'What did Claude assume that you had to correct?',
        'Whose answer do you still need before you can make a decision?',
      ],
    },
  },

  // 2. Find the relevant code.
  {
    type: 'standard',
    content: {
      title: '2. Point to a good example',
      icon: 'search',
      points: [
        'Use `@` to point Claude at the file or test where the problem shows up',
        'Give it a second example from your project that already works',
        'Ask where the two paths diverge and which existing code you could reuse',
        'If it used to work, ask what changed in the Git history of those files',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it — Follow the code',
      icon: 'rocket',
      description: `“Trace this example from input to result. Compare it with a working case in this project. Where do they first differ? Cite files and lines. Flag any guesses. Don’t edit anything.”

No working case? Ask Claude to find the nearest equivalent and explain why it chose it.

**Bring back** one line you checked yourself.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Q&A — Where did you look?',
      icon: 'users',
      points: [
        'What did Claude find that you didn’t know about?',
        'Did it follow the path your example actually takes?',
        'Which example would you point a new colleague at? Why?',
        'If Claude picked the wrong path, what clue would put it back on track?',
      ],
    },
  },

  // 3. Separate a plausible explanation from evidence.
  {
    type: 'standard',
    content: {
      title: '3. Make the problem smaller',
      icon: 'scissors',
      points: [
        'Can you reproduce it with one request, one file or one row of data?',
        'Remove one thing at a time. Does the problem still happen?',
        'Ask Claude for two possible causes and a prediction for each',
        'For a slow search, time the query and the wait before it starts separately',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it — Test a prediction',
      icon: 'rocket',
      description: `“Help me reduce this to the smallest example that still fails. Give me two possible causes. What would I observe in each case? Suggest one local check that tells them apart.”

Refactoring working code? Ask for two small examples: a typical case and an awkward one.

Run the check. **Bring back** the prediction and what actually happened.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Q&A — Which guess survived?',
      icon: 'users',
      points: [
        'What could you remove without losing the failure?',
        'What did your check rule out? What’s still a guess?',
        'Can’t reproduce it? What differs between your setup and the one that fails?',
        'What would you measure next? Ask the room',
      ],
    },
  },

  // 4. Challenge the proposed change.
  {
    type: 'standard',
    content: {
      title: '4. Set limits on the job',
      icon: 'clipboard-list',
      points: [
        'Ask for two approaches, including one that reuses what you have',
        'Compare what each might break and how easily you could undo it',
        'Name a **stopping point**: “Ask before changing the public API or adding a package”',
        'Use `/permissions` to review what Claude can do without asking',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it — Cut the scope',
      icon: 'rocket',
      description: `“Compare the smallest fix with one alternative. Check who else calls this code. Recommend one approach, name the files and the first test, then wait for approval.”

Add your own “stop and ask” condition.

**Bring back** one decision you kept for yourself.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Q&A — What did you leave out?',
      icon: 'users',
      points: [
        'Which option did you choose? Did Claude agree?',
        'What did Claude want to change that you’d leave alone?',
        'Where should it stop and ask you? Where are you happy for it to carry on?',
      ],
    },
  },

  // 5. Hand the work to another session.
  {
    type: 'comparison',
    content: {
      title: '5. Decide what Claude should remember',
      left: {
        label: 'Every task: CLAUDE.md',
        items: [
          'How to run the project and tests',
          'Team conventions Claude can’t infer',
          'A good example to follow',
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
    type: 'description',
    content: {
      title: 'Try it — Hand it over',
      icon: 'rocket',
      description: `“Write a handover for a fresh session. Separate what we observed from what we suspect. Include the command to reproduce it, the expected result and the first check.”

Correct it. Paste it into a fresh **Plan mode** session and ask: “What would you do first, and why?”

**Bring back** one thing the new session needed to know.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Q&A — Ready to change code?',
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
