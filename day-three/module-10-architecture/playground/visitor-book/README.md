# Visitor book: who was here?

> **Reception:** “I can download every visit. What I need is the list of visitors who were in the building when the shift changed. Can you give me that without breaking the download?”

**Extend · 30–45 minutes · Claude Code and Node.js 22.12+.** This is a working HTTP API. No packages or database are required.

## Run the starting project

From the module folder, [make a working copy](../README.md#start-with-a-clean-project) of `server.mjs` and `visits.json`:

```sh
node playground/start.mjs visitor-book
cd ~/fenwick-labs/visitor-book
node server.mjs
```

Open [GET /visits](http://127.0.0.1:5081/visits). On paper, list the visit IDs you think belong on reception's report at 09:30 UTC on 7 December 2026. Which decisions did you have to make?

## Give Claude the request

Stop the server with Ctrl+C. Start `claude --permission-mode plan` in the copy.

> Read server.mjs and visits.json. Reception wants to know who was in the building at a time they supply. Keep the existing download working. What would you ask reception before adding a route? Propose a plan. Don't implement it yet.

Compare the proposal with your decisions. Then give Claude the answers below. These are the rules reception agreed with the team writing the independent checks.

- `GET /present?at=2026-12-07T09:30:00Z` takes a real UTC timestamp in `YYYY-MM-DDTHH:MM:SSZ` format.
- Include a visit from its exact sign-in time until, but **not including**, its sign-out time. A missing sign-out means the visit is still open.
- Return **200** and complete matching records in file order, or `[]` if nobody was there. Keep separate visits separate.
- Missing or invalid time: **400** and a JSON object with a non-empty `error` message. Keep `GET /visits` unchanged.

Approve the plan, enable edits and continue in the same conversation:

> Save the agreement to PLAN.md. Implement the new route and run your own tests, including a boundary case. Don't edit visits.json. Show me how to call the route myself.

## Check it yourself

Restart `node server.mjs` in the copy. Check [the shift change](http://127.0.0.1:5081/present?at=2026-12-07T09:30:00Z) against your list. Change the time by one second in each direction. Then, from the **original module folder** in a separate terminal:

```sh
node --test playground/visitor-book/checks/check.mjs
```

The checks make real HTTP requests and compare the results with the untouched course records. If one fails, give Claude the request, expected result and response. Restart the server after each edit. Finish by showing both URLs working.

<details>
<summary>Hint if the shift change looks wrong</summary>

Trace each visit as a separate interval. At 09:00 two visitors share a name. At 09:30 one visit ends exactly when another starts. A test for “no sign-out” alone won't reconstruct the past.
</details>

## Try this

1. Write a test for a visit that spans midnight.
2. Add an optional host filter. Repeat the original checks with no filter.
3. Add a headcount route that uses the same definition of present.
4. Agree how to handle a sign-out before a sign-in.
5. Let reception supply a time with an explicit offset. Test two ways to describe the same instant.

## Questions

For discussion. There are no right answers.

- Which question did Claude ask that changed your plan?
- What could a forgotten sign-out do to a headcount?
- Would a historical report need all the fields the download contains?
