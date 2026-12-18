# Further reading: the final exercise

## The exercise

1. Pick one item from the reading list. ⭐ marks good places to start.
2. Read the part the entry points to. You don't need the whole thing.
3. Write two or three sentences connecting it to one of this module's run sheets or to the worked example: what does it explain, confirm or contradict?
4. Start one of the extensions at the end.

## Reading list

### Asking before building (sections 1 and 2)

**Mu, F., Shi, L., Wang, S., Yu, Z., Zhang, B., Wang, C., Liu, S., & Wang, Q. (2023). ClarifyGPT: Empowering LLM-based Code Generation with Intention Clarification. arXiv:2310.10996.** https://arxiv.org/abs/2310.10996

A model that checks whether a request is ambiguous, and asks clarifying questions before writing code, produces more correct code than one that guesses. Look for the section on how it decides a requirement is ambiguous. It's the brief's interview, automated, and it connects to `demo/02_the_brief.md`.

⭐ **Patton, J., with Economy, P. (2014). *User Story Mapping: Discover the Whole Story, Build the Right Product.* O'Reilly.**

How to get from "what do people do?" to a set of small pieces worth building, by laying out the journey first. Read the opening section, "Read This First", on why shared documents aren't shared understanding. It connects to sections 2 and 4: the brief and the journeys.

### Research and build vs buy (section 3)

**Nygard, M. (2011). "Documenting Architecture Decisions." Cognitect blog.** https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions

The short post that started **architecture decision records**: a decision, its context, and its consequences, one per file. Read all of it; it's short. `TECH.md` is a lighter version, and the "cheap to change, and not" list comes from the same idea. It also belongs with section 6.

### UX, for people and for models (section 4)

⭐ **Krug, S. (2014). *Don't Make Me Think, Revisited* (3rd ed.). New Riders.**

Usability for people who aren't designers. Read chapter 9, on testing with a few users, which is what `mockup.html` is for.

⭐ **Anthropic (2025). "Writing effective tools for agents — with agents." Anthropic Engineering.** https://www.anthropic.com/engineering/writing-tools-for-agents

How to name, describe and shape tools so a model uses them well, and how to evaluate them. Read the section on tool descriptions; it's what `playground/tool-descriptions` measures.

### Features and acceptance criteria (section 5)

⭐ **Adzic, G. (2011). *Specification by Example: How Successful Teams Deliver the Right Software.* Manning.**

Using real examples as the specification, so the same examples become the tests. Read chapter 7, on illustrating requirements with examples. It's the idea behind writing criteria with ticket numbers, in `demo/05_features.md`.

**North, D. (2006). "Introducing BDD." *Better Software* magazine, March 2006.** https://dannorth.net/blog/introducing-bdd/

Where **Given / When / Then** came from. Read the section "BDD provides a 'ubiquitous language' for analysis".

### The plan (section 7)

**Jiang, X., Dong, Y., Wang, L., Fang, Z., Shang, Q., Li, G., Jin, Z., & Jiao, W. (2024). Self-planning Code Generation with Large Language Models. *ACM Transactions on Software Engineering and Methodology*, 33(7), Article 182, 1–30. arXiv:2303.06689.** https://arxiv.org/abs/2303.06689

Having a model write a short plan before the code, then follow it, gives better code than asking for the code directly. Look for the comparison with and without planning. It's the reason the run sheet ends in Plan mode: "Plan step 1 of PLAN.md".

**Cockburn, A. (2004). *Crystal Clear: A Human-Powered Methodology for Small Teams.* Addison-Wesley.**

Describes the **walking skeleton**: the thinnest version that works end to end, built first. Read the walking skeleton strategy in chapter 3. It's step 1 of `PLAN.md`.

**AGENTS.md (2025). *AGENTS.md: a simple, open format for guiding coding agents.*** https://agents.md

The format Cursor and other coding agents read from a project's root. Read the examples, then compare them with the worked example's `AGENTS.md`.

### Where it went next

**GitHub (2025). *Spec Kit.*** https://github.com/github/spec-kit

A toolkit for **spec-driven development**: a specification, a plan and a task list written with an agent before the code, much like this module's folder. Read the README's description of its steps, and compare them with the seven here.

## Books, videos and posts

- **Brooks, F. P. (1995). *The Mythical Man-Month* (anniversary ed.). Addison-Wesley.** Chapter 11, "Plan to Throw One Away", then chapter 19, where Brooks says that advice was too simple and argues for growing a system in increments instead: a thin first version, then one step at a time.
- **Klein, G. (2007). "Performing a Project Premortem." *Harvard Business Review*, 85(9), 18–19.** The exercise in `playground/red-team-the-plan`, in one page.

## Extensions

Bigger than the playground. ★ is an afternoon; ★★★ is a weekend.

- ★ **A linter for the planning folder.** A script that checks every feature file has acceptance criteria in Given / When / Then, every `Depends on` names a file that exists, and every feature appears in a step of `PLAN.md`. Run it on the worked example. Static analysis of a plan, before Module 12 does it to code.
- ★ **A planning skill.** Turn the six run sheets into a Cursor rule or skill that runs the next planning step the folder is missing, and asks before it writes.
- ★★ **The plan as an MCP server.** Tools `next_step`, `get_feature` and `mark_done` over a planning folder, so any agent working on the project reads the plan the same way.
- ★★ **Golden set from the criteria.** Pull every Given / When / Then with a ticket number from `features/` into `golden.json`, and check each one against `data/issue-finder/` in code. Which criteria turn out to be wrong about the data?
- ★★★ **Build the issue finder to step 4.** Follow the worked example's `PLAN.md` with Cursor, a new chat for each step, and record the golden-set score after each. Did the ticket cards help as much as `TECH.md` hoped?
