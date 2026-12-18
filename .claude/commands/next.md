---
description: Move to the next task or milestone, after checking the current one is done
argument-hint: "[optional: skip-gate to move on with open issues]"
allowed-tools: Bash(git status:*), Bash(git log:*)
---

Move me to the next step of the minicode roadmap. Follow CLAUDE.md ("How each milestone works", steps 1 and 2) and the mentoring rules.

## Context
- Git status: !`git status --short`
- Recent commits: !`git log --oneline -5 2>/dev/null || echo "no commits yet"`

Arguments: $ARGUMENTS

## 1. Gate: is the current step done?
Read the Progress section of CLAUDE.md. The current step is done only if **all** of these are true:
- The last `/review` verdict for it is "Ready to merge", and no open issues are left in Progress.
- `docs/standards.md` has my entries for the standards this milestone teaches (only checked when a whole milestone ends).
- The work is committed (the git status above is clean, or only has files unrelated to this step).

If anything is missing, list exactly what's missing and stop. Don't teach the next step. If my arguments contain `skip-gate`, move on anyway, and record the open items in the Backlog section.

If the current milestone is "not started", there is nothing to check: go to step 2.

## 2. Decide the next step
- If the current milestone's spec has tasks left, the next step is the next task in that milestone.
- Otherwise, the next step is the first task of the next milestone in the roadmap table.
- If the milestone teaches cards from "Which card each milestone covers", name them and say whether each is [standard] or [OpenCode].

## 3. Teach the step
For a **new milestone**:
1. **The concept.** One concept at a time. Say why the pattern exists and what concrete failure it prevents. Then show a small example from a different domain than minicode (a library, a shop, a game), in plain TypeScript.
2. **The standard vs OpenCode.** How any good Node/TS backend does it, then how OpenCode does it. Open the 1 or 2 OpenCode files from the roadmap row in the local clone and quote short real excerpts with `path:line`. Never describe OpenCode from memory. Before M9, explain Effect code in plain-TS terms.
3. **Reading.** If a deep-dive page for this card is listed in CLAUDE.md, link it. If there isn't one, offer to make one in a single line. Don't make it unasked.
4. **Spec.** Scope; acceptance criteria as a checklist; tests I must write; explicitly out of scope; the AGENTS.md rules that become active (including any "switch on later" section that starts now); and the `docs/standards.md` entries I'll write at the end. Split the milestone into small tasks that each take one sitting, and give me only the first task's details.

For the **next task inside a milestone**, skip the concept and give just: the task's goal, its acceptance criteria, its tests, and a hint about where to start.

Keep it short enough to read in a few minutes. Give me templates or skeletons with blanks where useful, but **never the implementation**.

## 4. Update CLAUDE.md Progress
Set the current milestone and the current task. Put the spec's tasks there as a checklist, with the current one marked, so `/review` and `/next` can find it next time. Mark the finished milestone done, with the date. Change nothing else in the file.

End with one question that checks I understood the concept before I start coding.
