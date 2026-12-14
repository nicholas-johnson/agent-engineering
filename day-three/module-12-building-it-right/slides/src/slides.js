import { setup, tests, recovery, goals, review, reuse, icc } from './tips.js';

export const slides = [
  {
    type: 'title',
    content: {
      title: 'Use the Codex desktop app on a real project',
      subtitle: 'Agent Engineering — Nicholas Johnson',
      icon: 'sparkles',
    },
  },
  {
    type: 'title',
    content: {
      title: 'Use desktop tools to plan, test and review',
      subtitle: 'Module 12 — Getting Better Results with Codex',
      icon: 'check-square',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Open a local project for the workshop',
      icon: 'users',
      points: [
        'Choose a local Git project you can edit. Use a spare copy with working tests and sample data',
        'Type `/` in the message box to see what your app offers. Some options depend on the model and project',
        'Describe one problem and one behaviour you want to preserve',
      ],
    },
  },

  // 1. Make the failure visible.
  ...setup,
  {
    type: 'comparison',
    content: {
      title: 'Choose a test to protect the right behaviour',
      left: {
        label: 'Fixing a bug?',
        items: [
          'Write down the result you expect before asking Codex',
          'A **regression test** should fail on the old code and pass after the fix',
          'Keep it to catch the bug if it returns',
        ],
      },
      right: {
        label: 'Refactoring?',
        items: [
          'Run a few representative inputs through the existing code',
          'Check that the answers are worth keeping',
          'A **characterisation test** records behaviour that must stay the same',
        ],
      },
    },
  },
  {
    type: 'description',
    content: {
      title: 'Ask Codex for a test before the fix',
      icon: 'rocket',
      description: `Once you agree on the plan, ask Codex to implement the test. Before editing, confirm that your session allows changes to the working copy.

“Use our existing tools to write one test for this behaviour. Run it. Show me the expected and actual results. Stop before changing the application.”

No test suite? Record a repeatable command or user journey. **Bring back** the result.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Inspect the assertions to see what the test proves',
      icon: 'users',
      points: [
        'Did the result match your prediction? If it failed, did it reach the code you care about?',
        'Could the bug still be there even if this test passes?',
        'Did Codex replace the interesting part with a mock?',
        'Which behaviour would you deliberately choose **not** to preserve?',
      ],
    },
  },

  // 2. Give Codex a short feedback loop.
  ...tests,
  {
    type: 'standard',
    content: {
      title: 'Use a second example to challenge the fix',
      icon: 'refresh-cw',
      points: [
        'Give Codex the rule and one example. Keep a second example to check yourself',
        'For search, try a different query or change the data and repeat the same query',
        'Record which tests, lint or type checks already fail before the edit',
        'Give Codex a quick test to run as it works, then ask for the wider checks',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Make one change to isolate its effect',
      icon: 'rocket',
      description: `“Make the first agreed change only. Keep the test intact. Run the focused check, then the wider checks. Show the commands, results and anything you couldn’t verify. Don’t commit.”

Run your second example yourself. **Bring back** the result you expected and the one you got.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Compare test results to decide whether to accept the fix',
      icon: 'users',
      points: [
        'Did the fix work on the example you kept back?',
        'What did Codex actually run? What did it leave for you?',
        'Which failures are new? How can you tell?',
        'What evidence would you want before putting this in front of a user?',
      ],
    },
  },

  // 3. Recover when an approach fails.
  ...recovery,
  {
    type: 'standard',
    content: {
      title: 'Review the diff after interrupting a fix',
      icon: 'brain',
      points: [
        '**Same fix twice?** Use the Stop button. Ask what new evidence would justify another attempt',
        '**Long but useful?** Ask for a short handover and save the key facts',
        '**Wrong approach?** Save the facts, then start a new chat. File edits remain',
        '**Wrong edit?** Open the review pane. Undo only the unwanted edits',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Question an assumption to break a loop',
      icon: 'rocket',
      description: `**Stuck?** “Here’s the failure and what we’ve tried. Which assumption haven’t we checked? Suggest one observation, not another edit.”

**Working?** “Find an input where this fix might still give the wrong answer. Predict the result before we try it.”

**Bring back** the next check you chose.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Compare attempts to see what changed',
      icon: 'users',
      points: [
        'What did you stop Codex doing?',
        'Did a fresh session spot something the first one missed?',
        'What context did you have to put back?',
        'If you still need help, give us the symptom and one thing you’ve ruled out',
      ],
    },
  },

  // 4. Review the actual change.
  ...goals,
  ...review,
  {
    type: 'comparison',
    content: {
      title: 'Use a second reviewer to find counterexamples',
      left: {
        label: 'You read the diff',
        items: [
          'Open the review pane and inspect changed files, including new ones',
          'Was an assertion removed or a test skipped?',
          'Does the fix handle the general case or just the test input?',
        ],
      },
      right: {
        label: 'Codex looks for a counterexample',
        items: [
          'Start a fresh chat in the same local checkout',
          'Give it the original goal and the changes, without the builder’s explanation',
          'Ask for one way the fix could still be wrong',
        ],
      },
    },
  },
  {
    type: 'description',
    content: {
      title: 'Ask for line numbers to verify review findings',
      icon: 'rocket',
      description: `“Review the changes against this goal. Look for a weakened test, a missed case or an unrelated edit. For each concern, give me a file, a line and a way to check it. If you find nothing, say so. Don’t edit anything.”

Check the strongest claim yourself. No findings? Try a case the reviewer missed. **Bring back** your verdict and why.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Reproduce a finding to settle a disagreement',
      icon: 'users',
      points: [
        'What did you notice that the reviewer missed?',
        'Did Codex raise a concern that didn’t stand up? How did you check?',
        'What did you decide to keep, change or throw away?',
        'What would you still want a colleague to review?',
      ],
    },
  },

  // 5. Turn a repeated correction into a working habit.
  ...reuse,
  {
    type: 'three-way',
    content: {
      title: 'Use repeated corrections to improve your workflow',
      columns: [
        {
          label: 'A fact',
          items: ['“Here’s how we run tests.”', 'Put the command in **AGENTS.md**'],
        },
        {
          label: 'A routine',
          items: [
            '“Review this change against the ticket.”',
            'Save the steps as a **skill** you can call again',
          ],
        },
        {
          label: 'A requirement',
          items: [
            '“Never return stale results.”',
            'Ask Codex to add a regression test and run it locally',
          ],
        },
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Ask Codex to turn feedback into a reusable fix',
      icon: 'rocket',
      description: `“What did I have to correct during this task? Suggest one change that would help next time. Check what the project already has before suggesting anything new.”

Keep one useful test, instruction or reusable prompt. Try it on a different example.

**Bring back** the thing you’ll use tomorrow.`,
    },
  },
  ...icc,
  {
    type: 'standard',
    content: {
      title: 'Pick one technique to try on your next task',
      icon: 'party-popper',
      points: [
        'What did you set out to fix? What happens now?',
        'What evidence convinced you? What’s still unverified?',
        'Where did you overrule Codex?',
        'Which prompt, test or habit would you recommend to the room?',
        'What questions are still open?',
      ],
    },
  },
];
