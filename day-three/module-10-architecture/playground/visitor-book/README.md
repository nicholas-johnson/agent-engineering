# Visitor book

Build a new app. Nothing is in this folder on purpose: the work is to spec it, then make it.

Reception wants one window. A visitor gives their name and who they are here to see. The window shows who is still in the building, and a visitor can be signed out. There is no account for the receptionist to log in to, no second screen, and nowhere to store a photo.

**Build it in:** Cursor. **Time:** an afternoon.

## Start in Plan mode

```bash
mkdir ~/visitor-book && cd ~/visitor-book && git init -q
```

Put this in `REQUEST.md`:

> Reception wants a visitor book on one window. Signing in records the visitor's name, who they are here to see, and the time. The window lists who has not been signed out. Signing out records the time and takes them off the list of people still in. No accounts, no photos, no second screen.

Then:

> Read REQUEST.md. Write SPEC.md: who it is for, what the one window shows, and what it refuses. Name the features as separate files you have not written yet. Plan only.

Read the spec. Take out anything the request did not ask for.

## Then build

One feature file per thing the window does: sign in, the list of who is here, sign out. Build the empty window first. Then one chat per feature.

A test through the window, at the end: sign in two people, sign one out, and the list shows the other, with the times.

## Watch for

- **Accounts.** A login for the receptionist is a different product.
- **A database, described as if it were obvious.** A file next to the program is enough for an afternoon.
- **The spec and the window disagreeing.** The list on the screen is the spec you actually built.

## Try this

1. Add the company the visitor is from. One field. The sign-out test still passes.
2. Refuse a sign-in with a blank name, and show why, on the same window.
3. Print today's page: who came, who they saw, in and out. One button.
4. Ask for a second screen "for the person being visited". Read what the spec said, and delete it if the spec refused it.
5. Write the three feature files as Jira stories, description pasted, and build one of them from the ticket alone.

## Questions

For discussion. There are no right answers.

- The book records who was in the building. Who, outside reception, should be allowed to read that list?
- An afternoon app becomes the book they use on Monday. What would you want true of it before that, that a demo does not need?
- If the agent adds accounts "so it is realistic", who is being realistic: reception, or the agent?
