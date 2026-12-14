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
      title: 'Module 12 — Getting Better Results',
      subtitle: 'How do I know Claude’s done it right?',
      icon: 'check-square',
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Check-in — Where are you?',
      icon: 'users',
      points: [
        'Tell us what you’re fixing in one sentence',
        'What should we be able to see **before** and **after**?',
        'What’s the one thing you don’t want Claude to change?',
        'Still investigating? What could someone here help you rule out?',
      ],
    },
  },

  // 1. Make the failure visible.
  {
    type: 'description',
    content: {
      title: '“All 16 tests pass.”',
      icon: 'question',
      description: `They do. Flat 3B’s heating still comes on at **05:30**.

If Claude ran those same tests after a fix, what would that tell us?

What test would have caught the bug yesterday?`,
    },
  },
  {
    type: 'code',
    content: {
      title: 'Demo — Ask for the test only',
      code: `Add one regression test for learned_rate.
A gain of 2.5 degrees in 30 minutes means 5 degrees an hour.
Use the existing test style. Run the test and show me
the failure. Stop. Don't change the application yet.`,
      highlights: [
        'Continue the Warm Wake demo, part 2. Leave **Plan mode** and review each edit',
        'A **regression test** catches this bug if it comes back',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Your turn — Catch your bug',
      icon: 'rocket',
      description: `“Write the smallest test that reproduces my example. Use the project’s existing test tools. Run it, show me expected and actual results, then stop. Leave the application alone.”

No test suite? Repeat a command or a short user journey and record what happens.

**Bring back** the failure you want to fix.`,
    },
  },
  {
    type: 'comparison',
    content: {
      title: 'Check-in — Did it fail for the right reason?',
      left: {
        label: 'Useful failure',
        items: [
          'The test reached `learned_rate`',
          'Expected **5**, got **0.0833…**',
          'We can explain the difference',
        ],
      },
      right: {
        label: 'What if it didn’t?',
        items: [
          'Import failed? Fix the test setup first',
          'Already passes? Check the input and the assertion',
          'Did a mock replace the very code we need to run?',
        ],
      },
    },
  },

  // 2. Give Claude a short feedback loop.
  {
    type: 'standard',
    content: {
      title: 'What can Claude check without you?',
      icon: 'refresh-cw',
      points: [
        'A **focused test** tells it quickly whether the change worked',
        'The **wider suite** checks for damage elsewhere',
        'Use the project’s existing lint and type checks. Note failures that were there before',
        'You decide whether the original problem is solved',
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'Demo — Make one change',
      code: `Make the rate test pass. Keep the test and the limit intact.
Run the Warm Wake tests, then the full suite.
Run both saved homes. Show the commands and results.
If another change seems necessary, stop and explain why.`,
      highlights: [
        'Watch the edit. What is Claude asking permission to do?',
        'Predict the two start times before reading the output',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Your turn — Make the fix',
      icon: 'rocket',
      description: `“Implement the first agreed change only. Keep the test intact. Run our focused check, then the wider checks we agreed. Show what ran, what failed and what you couldn’t check. Don’t commit.”

Run your original example yourself. **Bring back** a before and after, or the first thing that still fails.`,
    },
  },
  {
    type: 'comparison',
    content: {
      title: 'Check-in — Would you accept it?',
      left: {
        label: 'Flat 3B',
        items: [
          'Before: **05:30**',
          'Required: **06:36**',
          'Does the original example now work?',
        ],
      },
      right: {
        label: '14 Mill Lane',
        items: [
          'Before: **05:00**',
          'Required: **05:00**',
          'What did you check that should stay the same?',
        ],
      },
    },
  },

  // 3. Recover when an approach fails.
  {
    type: 'description',
    content: {
      title: 'Claude’s on its third attempt',
      icon: 'alert-triangle',
      description: `It’s edited the same function twice. The test still fails. It wants to try again.

Press **Esc** to interrupt. Ask: “What new evidence would make a third attempt different?”

If nothing’s changed, what would you do instead?`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Keep the context or start again?',
      icon: 'brain',
      points: [
        '**Long but useful?** `/compact` summarises the conversation. Say what to keep',
        '**Wrong approach?** Save the facts, then `/clear` for a fresh conversation. File edits remain',
        '**Wrong edit?** `/rewind` lets you review checkpoints. Shell changes may remain',
        'Check `git status` and the diff before continuing',
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'Demo — Get a second opinion',
      code: `Someone suggests reducing the limit to 30 minutes.
Don't edit anything. Find a case where that looks like
an improvement but still gives the wrong result.
What check would settle it?`,
      highlights: [
        'Open a fresh **Plan mode** session. Give it the ticket, not the earlier explanation',
        'Keep the working fix. Test the alternative on paper',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Your turn — Change the question',
      icon: 'rocket',
      description: `**Stuck?** “Here’s the failure and what we’ve tried. Which assumption haven’t we checked? Suggest one observation, not another edit.”

**Working?** “Find an input where this fix might still give the wrong answer. Predict the result before we try it.”

**Bring back** the next check you chose.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Check-in — What broke the loop?',
      icon: 'users',
      points: [
        'What did you stop Claude doing?',
        'Did a fresh session spot something the first one missed?',
        'What context did you have to put back?',
        'If you still need help, give us the symptom and one thing you’ve ruled out',
      ],
    },
  },

  // 4. Review the actual change.
  {
    type: 'comparison',
    content: {
      title: 'Could the tests pass for the wrong reason?',
      left: {
        label: 'Read the test',
        items: [
          'Did the expected answer change?',
          'Was an assertion removed or a test skipped?',
          'Does it call the real code?',
        ],
      },
      right: {
        label: 'Read the fix',
        items: [
          'Does it special-case the example?',
          'Does it hide a failure and return a default?',
          'What else changed, and why?',
        ],
      },
    },
  },
  {
    type: 'code',
    content: {
      title: 'Demo — Give a reviewer a job',
      code: `Use a separate subagent to review the uncommitted changes.
Give it the ticket and the diff. Ask it to check the units,
the 90-minute cap and homes with no history.
For each concern, give a file, a line and a way to test it.
Report only. Don't make edits.`,
      highlights: [
        'A **subagent** works in its own context. Give it a question the builder might have missed',
        'Check its strongest claim against the code',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Your turn — Review the diff',
      icon: 'rocket',
      description: `Read the changes yourself first. Include new files. Then ask a subagent or a fresh Claude session:

“Review this change against my original goal. Look for a weakened test, a missed case or an unrelated edit. Show evidence. Don’t fix anything.”

**Bring back** one finding you accepted or challenged, and why.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Check-in — Who was right?',
      icon: 'users',
      points: [
        'What did you notice that the reviewer missed?',
        'Did Claude raise a concern that didn’t stand up? How did you check?',
        'For a home with **no history**, the default is already in degrees per hour',
        'Where could a conversion accidentally change that default?',
      ],
    },
  },

  // 5. Turn a repeated correction into a working habit.
  {
    type: 'three-way',
    content: {
      title: 'What have you told Claude three times?',
      columns: [
        {
          label: 'A fact',
          items: ['“Here’s how we run tests.”', 'Put the command in **CLAUDE.md**'],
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
            '“Never break the time limit.”',
            'Write a test. A **hook** can run it locally; require it in CI',
          ],
        },
      ],
    },
  },
  {
    type: 'code',
    content: {
      title: 'Demo — What should we keep?',
      code: `Read CLAUDE.md and the files it imports.
Which instruction already covers running the tests?
Which mistake today belongs in a test instead?
Suggest one improvement. Don't change anything.`,
      highlights: [
        'Dormouse already has a test command and a test for the limit',
        'What does the new rate test do that a reminder couldn’t?',
      ],
    },
  },
  {
    type: 'description',
    content: {
      title: 'Your turn — Save one useful thing',
      icon: 'rocket',
      description: `“What did I have to correct during this task? Suggest one change that would help next time. Check what the project already has before suggesting anything new.”

Keep one useful test, instruction or reusable prompt. Try it on a different example.

**Bring back** the thing you’ll use tomorrow.`,
    },
  },
  {
    type: 'standard',
    content: {
      title: 'Show and tell',
      icon: 'party-popper',
      points: [
        'Show us the problem and what happens now',
        'What evidence convinced you? What’s still unverified?',
        'Where did you overrule Claude?',
        'What will you ask differently next time?',
      ],
    },
  },
];
