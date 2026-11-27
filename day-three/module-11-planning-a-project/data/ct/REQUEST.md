# CT

**From:** the engineering lead at Corbel Test Systems

CT is our internal software for testing card transactions. It works, but it's written in old code and is in desperate need of a refresh: a refactor into C#. It has been on the to-do list for years, because it would take a developer out for a long time. The code is so old that they would have to decode it and understand it before they could start the refactor.

This is the one that would win us the most brownie points.

## Part two

Expose CT as **MCP tools**, so Cursor or an agent can drive it: list the test plans, run a test, read the results. Then, maybe, an **agent** that runs the same test plan on the old CT and the new one, and explains any differences.

## What's here

To come: a stand-in for CT's code.
