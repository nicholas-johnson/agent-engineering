# Plan: the issue finder

Small steps, each a day or less, each with a check. Step 1 goes all the way through, thinly. Every step after it makes one part better, and is measured.

## Step 1: end to end, thinly

**Features:** a first cut of `import-tickets.md`, `find-similar-tickets.md`, `search-page.md` and `tool-search-tickets.md`.

**At the end:** the two export files are read; each ticket's raw text is embedded into ChromaDB; a bare page takes a ticket number and lists the five closest tickets; and an MCP server with one tool, `search_tickets`, is set up in Cursor.

**Check:** searching `48655` on the page lists five tickets, and none of them is #48655. In Cursor, "have we had contactless timeouts before?" calls `search_tickets`. Write down where CTS-1187 comes: it may not be in the top five yet.

## Step 2: the golden set

**Features:** the last criterion of `find-similar-tickets.md`.

**At the end:** `golden.json`, ten repeat tickets with the tickets that answer them, taken from the sample and checked by Priya; and a script that searches each and reports how many have their answer in the top five.

**Check:** the script runs and prints a score out of ten. That number is the baseline every later step is measured against. Run Zendesk Copilot's similar tickets on the same ten, by hand, if we can get a trial (`TECH.md`, decision 1).

## Step 3: clean tickets

**Features:** `clean-tickets.md`; the rest of `import-tickets.md`.

**At the end:** signatures and notices are removed, logs kept apart, both comments read from Jira's export, links in both directions.

**Check:** the acceptance criteria in both files pass. The golden-set score is no lower than step 2's.

## Step 4: ticket cards

**Features:** `ticket-cards.md`.

**At the end:** a card per ticket from gpt-6-luna, embedded instead of the raw text, and not made again for unchanged tickets.

**Check:** the criteria pass. The golden-set score is higher than step 3's, or we try gpt-6.1-terra for the cards before going on.

## Step 5: results people can use

**Features:** the rest of `find-similar-tickets.md` and `search-page.md`.

**At the end:** the fix first on each result, a bug grouped with its customer tickets, and "nothing similar" below a threshold set from the golden set.

**Check:** every criterion in both files passes, including #48405 and the "dark mode" search.

## Step 6: read a ticket, and say when it's wrong

**Features:** `tool-get-ticket.md`, `not-the-same.md`.

**Check:** the criteria pass. In Cursor, "what fixed CTS-1187?" calls `get_ticket` and gives the workaround.

## Step 7: problem areas

**Features:** `problem-areas.md`, `tool-list-problem-areas.md`.

**Check:** the four problems in `problem-areas.md` are found, with the right tickets. The engineering lead decides the open question about release packages.

## Step 8: keep it current

**Features:** `keep-it-current.md`.

**At the end:** read-only API accounts; the update every hour reads what changed from Jira and Zendesk.

**Check:** the criteria pass against a test Zendesk ticket. Blocked until the open question about OpenAI in `BRIEF.md` is answered: real tickets don't go to OpenAI before then.

## Step 9: the triage agent, drafts only

**Features:** `triage-agent.md`, the Drafts list in `agent-drafts.md`.

**At the end:** the agent drafts notes for new tickets into the Drafts list. Nothing is posted anywhere.

**Check:** the criteria pass, including the golden set three times over (8 of 10, every time).

## Step 10: posting approved drafts

**Features:** the rest of `agent-drafts.md`.

**Check:** the criteria pass on a test ticket: **Post** makes an internal note, never a public reply, and the log says who posted it.
