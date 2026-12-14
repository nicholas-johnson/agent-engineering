import { setup, tests, recovery, goals, review, reuse, icc } from './tips.js';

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
      title: 'Module 12 — Getting Better Results with Codex',
      subtitle: 'How do I know the change works?',
      icon: 'check-square',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Where are you starting?',
      icon: 'users',
      points: [
        'Tell us what you’re fixing in one sentence',
        'What should be different **after** the fix?',
        'What’s the one thing you don’t want Codex to change?',
        'Still investigating? What could someone here help you rule out?',
      ],
    },
  },

  // 1. Make the failure visible.
  ...setup,
  {
    type: 'comparison',
    content: {
      title: '1. Choose the right test',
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
      title: 'Try it — Ask for the test only',
      icon: 'rocket',
      description: `Leave **Plan mode**. If you selected read-only access, use **/permissions** to allow edits in your working copy.

“Use our existing tools to write one test for this behaviour. Run it. Show me the expected and actual results. Stop before changing the application.”

No test suite? Record a repeatable command or user journey. **Bring back** the result.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Q&A — What does your test prove?',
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
      title: '2. Keep one example back',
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
      title: 'Try it — Make one change',
      icon: 'rocket',
      description: `“Make the first agreed change only. Keep the test intact. Run the focused check, then the wider checks. Show the commands, results and anything you couldn’t verify. Don’t commit.”

Run your second example yourself. **Bring back** the result you expected and the one you got.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Q&A — Would you accept it?',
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
      title: '3. Break the loop',
      icon: 'brain',
      points: [
        '**Same fix twice?** Press Esc. Ask what new evidence would justify another attempt',
        '**Long but useful?** `/compact` summarises the conversation. Save key facts first',
        '**Wrong approach?** Save the facts, then `/new` for a fresh conversation. File edits remain',
        '**Wrong edit?** `/diff` shows what changed. Undo only the unwanted edits',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it — Change the question',
      icon: 'rocket',
      description: `**Stuck?** “Here’s the failure and what we’ve tried. Which assumption haven’t we checked? Suggest one observation, not another edit.”

**Working?** “Find an input where this fix might still give the wrong answer. Predict the result before we try it.”

**Bring back** the next check you chose.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Q&A — What broke the loop?',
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
      title: '4. Give the reviewer a different job',
      left: {
        label: 'You read the diff',
        items: [
          'Check `git status` and `git diff HEAD`. Open new files too',
          'Was an assertion removed or a test skipped?',
          'Does the fix handle the general case or just the test input?',
        ],
      },
      right: {
        label: 'Codex looks for a counterexample',
        items: [
          'Use a separate **subagent** or a fresh session',
          'Give it the original goal and the changes, without the builder’s explanation',
          'Ask for one way the fix could still be wrong',
        ],
      },
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it — Review the diff',
      icon: 'rocket',
      description: `“Review the changes against this goal. Look for a weakened test, a missed case or an unrelated edit. For each concern, give me a file, a line and a way to check it. If you find nothing, say so. Don’t edit anything.”

Check the strongest claim yourself. No findings? Try a case the reviewer missed. **Bring back** your verdict and why.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Q&A — Who was right?',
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
      title: '5. What have you told Codex three times?',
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
            'Write a test. Run it locally and require it in CI',
          ],
        },
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Try it — Save one useful thing',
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
      title: 'Q&A — What will you use tomorrow?',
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
